export default {
  name: 'setfooter',
  description: 'Set bot footer',
  category: 'settings',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const fs = require('fs');
    const footer = args.join(' ');
    
    if (!footer) {
      const current = fs.readFileSync('./footer.json', 'utf8');
      const data = JSON.parse(current || '{"footer":"PAXTON MD - KING OF BOTS 👑"}');
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 SET FOOTER 〕━━⬣
┃ 📝 Current: ${data.footer}
┃ 💡 Usage: ${prefix}setfooter <text>
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    fs.writeFileSync('./footer.json', JSON.stringify({ footer, updated: Date.now() }, null, 2));
    global.BOT_FOOTER = footer;
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 SET FOOTER 〕━━⬣
┃ ✅ Footer changed to: ${footer}
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
