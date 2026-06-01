export default {
  name: 'setfooter',
  description: 'Set bot footer message',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const footer = args.join(' ');
    if (!footer) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 SET FOOTER 〕━━⬣
┃ 📝 Usage: ${prefix}setfooter <text>
┃ Current: ${global.BOT_FOOTER || 'PAXTON MD - KING OF BOTS 👑'}
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    global.BOT_FOOTER = footer;
    const fs = require('fs');
    fs.writeFileSync('./footer.json', JSON.stringify({ footer, updated: Date.now() }, null, 2));
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 SET FOOTER 〕━━⬣
┃ ✅ Footer updated:
┃ 💭 ${footer}
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
