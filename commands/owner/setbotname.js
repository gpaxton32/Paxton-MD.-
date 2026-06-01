export default {
  name: 'setbotname',
  description: 'Change bot name',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const name = args.join(' ');
    if (!name) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 SET BOT NAME 〕━━⬣
┃ 📝 Usage: ${prefix}setbotname <name>
┃ Current: ${global.BOT_NAME || 'PAXTON MD'}
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    global.BOT_NAME = name;
    process.env.BOT_NAME = name;
    
    const fs = require('fs');
    fs.writeFileSync('./botname.json', JSON.stringify({ name, updated: Date.now() }, null, 2));
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 SET BOT NAME 〕━━⬣
┃ ✅ Bot name changed to: ${name}
┃ 🔄 Restart may be needed for full effect
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
