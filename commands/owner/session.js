export default {
  name: 'session',
  description: 'Get bot session string',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const fs = require('fs');
    const path = require('path');
    
    const credsPath = './session/creds.json';
    
    if (!fs.existsSync(credsPath)) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 SESSION 〕━━⬣
┃ ❌ No session found
┃ 🔐 Please pair the bot first
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    const creds = fs.readFileSync(credsPath, 'utf8');
    const sessionString = Buffer.from(creds).toString('base64');
    const fullSession = `PAXTON-SESSION:${sessionString}`;
    
    // Send as file and as text
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 YOUR SESSION 〕━━⬣
┃ ✅ Copy this session string
┃ 📦 Save it securely
┃ 🔄 Use on any device
╰━━━━━━━━━━━━━━⬣
      
\`\`\`
${fullSession}
\`\`\`

⚠️ Keep this private! Anyone with this can control your bot.`
    });
    
    // Also save to file
    fs.writeFileSync('./session.txt', fullSession);
    
    // Send as document
    await sock.sendMessage(msg.key.remoteJid, {
      document: fs.readFileSync('./session.txt'),
      fileName: 'paxton-session.txt',
      mimetype: 'text/plain',
      caption: '📎 Your session file - Keep safe!'
    });
  }
};
