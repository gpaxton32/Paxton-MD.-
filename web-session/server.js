import express from 'express';
import { makeWASocket, useMultiFileAuthState, DisconnectReason, Browsers } from '@whiskeysockets/baileys';
import QRCode from 'qrcode';
import { Server } from 'socket.io';
import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: "*" },
    pingTimeout: 60000,
    pingInterval: 25000
});

app.use(express.json());
app.use(express.static(__dirname));

const activeGenerations = new Map();

// Simple logger
const log = {
    info: (msg) => console.log(`[INFO] ${msg}`),
    error: (msg) => console.log(`[ERROR] ${msg}`),
    success: (msg) => console.log(`[SUCCESS] ${msg}`)
};

async function sendWhatsAppMessage(number, message, sessionString = null) {
    return new Promise(async (resolve) => {
        const tempDir = `./temp_${Date.now()}`;
        try {
            const jid = number.includes('@') ? number : `${number}@s.whatsapp.net`;
            const { state, saveCreds } = await useMultiFileAuthState(tempDir);
            const sock = makeWASocket({
                auth: state,
                browser: Browsers.ubuntu('Chrome'),
                printQRInTerminal: false,
                logger: { level: 'silent', child: () => ({ level: 'silent' }) }
            });
            
            sock.ev.on('creds.update', saveCreds);
            
            const timeout = setTimeout(() => {
                if (fs.existsSync(tempDir)) fs.rmSync(tempDir, { recursive: true, force: true });
                resolve(false);
            }, 30000);
            
            sock.ev.on('connection.update', async (update) => {
                const { connection } = update;
                if (connection === 'open') {
                    await sock.sendMessage(jid, { text: message });
                    if (sessionString) {
                        await sock.sendMessage(jid, { text: sessionString });
                    }
                    clearTimeout(timeout);
                    setTimeout(() => {
                        sock.ws.close();
                        if (fs.existsSync(tempDir)) fs.rmSync(tempDir, { recursive: true, force: true });
                    }, 2000);
                    resolve(true);
                }
            });
        } catch (error) {
            if (fs.existsSync(tempDir)) fs.rmSync(tempDir, { recursive: true, force: true });
            resolve(false);
        }
    });
}

// Generate pairing code endpoint
app.post('/api/pairing', async (req, res) => {
    const { phoneNumber, sessionName, yourNumber } = req.body;
    
    if (!phoneNumber || !sessionName || !yourNumber) {
        return res.status(400).json({ error: 'Missing required fields' });
    }
    
    const sessionDir = `./sessions/${sessionName}`;
    
    try {
        if (!fs.existsSync('./sessions')) fs.mkdirSync('./sessions', { recursive: true });
        
        const { state, saveCreds } = await useMultiFileAuthState(sessionDir);
        const sock = makeWASocket({
            auth: state,
            browser: Browsers.ubuntu('Chrome'),
            printQRInTerminal: false,
            logger: { level: 'silent', child: () => ({ level: 'silent' }) }
        });
        
        activeGenerations.set(sessionName, { sock, saveCreds, yourNumber });
        
        sock.ev.on('creds.update', saveCreds);
        
        sock.ev.on('connection.update', async (update) => {
            const { connection, lastDisconnect } = update;
            
            if (connection === 'open') {
                log.success(`Session ${sessionName} connected`);
                
                const credsPath = path.join(sessionDir, 'creds.json');
                if (fs.existsSync(credsPath)) {
                    const creds = fs.readFileSync(credsPath, 'utf8');
                    const sessionString = Buffer.from(creds).toString('base64');
                    const fullSession = `PAXTON-SESSION:${sessionString}`;
                    
                    fs.writeFileSync(`./sessions/${sessionName}.txt`, fullSession);
                    
                    const message = `🦇 *PAXTON MD*\n━━━━━━━━━━━━━━━━━━━━\n✅ Session Generated!\n\n📦 Name: ${sessionName}\n🔐 String:\n${fullSession}\n\n⚠️ Keep private!`;
                    
                    await sendWhatsAppMessage(yourNumber, message, fullSession);
                    
                    io.emit('session-ready', {
                        sessionName,
                        sessionString: fullSession,
                        message: '✅ Session sent to your WhatsApp!'
                    });
                }
            }
            
            if (connection === 'close') {
                activeGenerations.delete(sessionName);
            }
        });
        
        setTimeout(async () => {
            try {
                const code = await sock.requestPairingCode(phoneNumber);
                const formattedCode = code.match(/.{1,4}/g).join('-');
                
                io.emit('pairing-code', {
                    sessionName,
                    code: formattedCode,
                    phone: phoneNumber
                });
                
                log.info(`Pairing code for ${phoneNumber}: ${formattedCode}`);
                res.json({ success: true, message: 'Pairing code requested' });
                
            } catch (error) {
                io.emit('error', { message: `Failed: ${error.message}` });
                res.status(500).json({ error: error.message });
            }
        }, 2000);
        
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Generate QR endpoint
app.post('/api/qr', async (req, res) => {
    const { sessionName, yourNumber } = req.body;
    
    if (!sessionName || !yourNumber) {
        return res.status(400).json({ error: 'Missing required fields' });
    }
    
    const sessionDir = `./sessions/${sessionName}`;
    
    try {
        if (!fs.existsSync('./sessions')) fs.mkdirSync('./sessions', { recursive: true });
        
        const { state, saveCreds } = await useMultiFileAuthState(sessionDir);
        const sock = makeWASocket({
            auth: state,
            browser: Browsers.ubuntu('Chrome'),
            printQRInTerminal: false,
            logger: { level: 'silent', child: () => ({ level: 'silent' }) }
        });
        
        activeGenerations.set(sessionName, { sock, saveCreds, yourNumber });
        
        sock.ev.on('creds.update', saveCreds);
        
        sock.ev.on('connection.update', async (update) => {
            const { qr, connection } = update;
            
            if (qr) {
                const qrDataURL = await QRCode.toDataURL(qr);
                io.emit('qr-code', { sessionName, qr: qrDataURL });
            }
            
            if (connection === 'open') {
                const credsPath = path.join(sessionDir, 'creds.json');
                if (fs.existsSync(credsPath)) {
                    const creds = fs.readFileSync(credsPath, 'utf8');
                    const sessionString = Buffer.from(creds).toString('base64');
                    const fullSession = `PAXTON-SESSION:${sessionString}`;
                    
                    fs.writeFileSync(`./sessions/${sessionName}.txt`, fullSession);
                    
                    const message = `🦇 *PAXTON MD Session*\n━━━━━━━━━━━━━━━━━━━━\n✅ Session Generated!\n\n📦 Name: ${sessionName}\n🔐 String:\n${fullSession}\n\n⚠️ Keep private!`;
                    
                    await sendWhatsAppMessage(yourNumber, message, fullSession);
                    
                    io.emit('session-ready', {
                        sessionName,
                        sessionString: fullSession,
                        message: '✅ Session sent to your WhatsApp!'
                    });
                }
            }
        });
        
        res.json({ success: true, message: 'QR code generated' });
        
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// List sessions
app.get('/api/sessions', (req, res) => {
    if (!fs.existsSync('./sessions')) {
        return res.json({ sessions: [] });
    }
    const sessionFiles = fs.readdirSync('./sessions').filter(f => f.endsWith('.txt'));
    const sessions = sessionFiles.map(f => ({ name: f.replace('.txt', '') }));
    res.json({ sessions });
});

// Delete session
app.delete('/api/session/:name', (req, res) => {
    const { name } = req.params;
    const sessionDir = `./sessions/${name}`;
    const sessionFile = `./sessions/${name}.txt`;
    
    try {
        if (fs.existsSync(sessionDir)) fs.rmSync(sessionDir, { recursive: true, force: true });
        if (fs.existsSync(sessionFile)) fs.unlinkSync(sessionFile);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Health check
app.get('/health', (req, res) => {
    res.json({ 
        status: 'online', 
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    });
});

// Create directories
if (!fs.existsSync('./sessions')) fs.mkdirSync('./sessions', { recursive: true });

// Serve index
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`\n🦇 PAXTON MD Session Generator running on port ${PORT}\n`);
});
