export default {
  name: 'pair',
  description: 'Pair bot with new device',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const phoneNumber = args[0];
    
    if (!phoneNumber) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 PAIR BOT 〕━━⬣
┃ 📝 Usage: ${prefix}pair 27791234567
┃ 💡 Bot will send session after pairing
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 PAIRING 〕━━⬣
┃ 🔐 Requesting pairing code...
┃ 📞 Number: +${phoneNumber}
┃ ⏳ Please wait...
╰━━━━━━━━━━━━━━⬣`
    });
    
    // This will trigger pairing code
    // The actual pairing happens in the main bot
    global.pairingNumber = phoneNumber;
    global.pairingRequested = true;
    
    // Wait for pairing
    setTimeout(async () => {
      if (global.pairedSession) {
        const fs = require('fs');
        const creds = fs.readFileSync('./session/creds.json', 'utf8');
        const sessionString = Buffer.from(creds).toString('base64');
        
        await sock.sendMessage(msg.key.remoteJid, { 
          text: `╭━━━〔 PAIRED SUCCESSFULLY 〕━━⬣
┃ ✅ Bot paired with +${phoneNumber}
┃ 📦 Session generated
┃ 🔄 Use .session to get string
╰━━━━━━━━━━━━━━⬣`
        });
      }
    }, 15000);
  }
};
