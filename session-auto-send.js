// Add to index.js - Auto send session after pairing
if (global.pairingRequested && !global.sessionSent) {
  const fs = require('fs');
  const credsPath = './session/creds.json';
  
  if (fs.existsSync(credsPath)) {
    const creds = fs.readFileSync(credsPath, 'utf8');
    const sessionString = Buffer.from(creds).toString('base64');
    const fullSession = `PAXTON-SESSION:${sessionString}`;
    
    await sock.sendMessage(global.pairingNumber + '@s.whatsapp.net', {
      text: `╭━━━〔 PAXTON MD SESSION 〕━━⬣
┃ ✅ Bot paired successfully!
┃ 📦 Your session string:
╰━━━━━━━━━━━━━━⬣

\`\`\`
${fullSession}
\`\`\`

📌 HOW TO USE:
1. Copy this session string
2. Add to ENV as SESSION_ID
3. Deploy on any platform
4. Bot will auto-connect

⚠️ Keep this private!`
    });
    
    global.sessionSent = true;
    console.log('✅ Session sent to owner after pairing');
  }
}
