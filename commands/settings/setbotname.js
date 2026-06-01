export default {
  name: 'setbotname',
  description: 'Change bot name',
  category: 'settings',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const fs = require('fs');
    const name = args.join(' ');
    
    if (!name) {
      const current = fs.readFileSync('./botname.json', 'utf8');
      const data = JSON.parse(current || '{"name":"PAXTON MD"}');
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 SET BOT NAME 〕━━⬣
┃ 📝 Current: ${data.name}
┃ 💡 Usage: ${prefix}setbotname <name>
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    fs.writeFileSync('./botname.json', JSON.stringify({ name, updated: Date.now() }, null, 2));
    global.BOT_NAME = name;
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 SET BOT NAME 〕━━⬣
┃ ✅ Bot name changed to: ${name}
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
