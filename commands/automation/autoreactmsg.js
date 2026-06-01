export default {
  name: 'autoreactmsg',
  description: 'Auto react to messages',
  category: 'automation',
  async execute(sock, msg, args, prefix) {
    const fs = require('fs');
    const status = args[0]?.toLowerCase();
    const emoji = args[1] || '👑';
    
    if (status === 'on') {
      fs.writeFileSync('./autoreactmsg.json', JSON.stringify({ enabled: true, emoji }, null, 2));
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 AUTO REACT MESSAGE 〕━━⬣
┃ ✅ Auto react ENABLED
┃ 😀 Emoji: ${emoji}
╰━━━━━━━━━━━━━━⬣`
      });
    } else if (status === 'off') {
      fs.writeFileSync('./autoreactmsg.json', JSON.stringify({ enabled: false }, null, 2));
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 AUTO REACT MESSAGE 〕━━⬣
┃ ❌ Auto react DISABLED
╰━━━━━━━━━━━━━━⬣`
      });
    } else {
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 AUTO REACT MESSAGE 〕━━⬣
┃ 💡 Usage: ${prefix}autoreactmsg on 👑
╰━━━━━━━━━━━━━━⬣`
      });
    }
  }
};
