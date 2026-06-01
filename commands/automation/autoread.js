export default {
  name: 'autoread',
  description: 'Auto read messages',
  category: 'automation',
  async execute(sock, msg, args, prefix) {
    const fs = require('fs');
    const status = args[0]?.toLowerCase();
    
    if (status === 'on') {
      fs.writeFileSync('./autoread.json', JSON.stringify({ enabled: true }, null, 2));
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 AUTO READ 〕━━⬣
┃ ✅ Auto read messages ENABLED
╰━━━━━━━━━━━━━━⬣`
      });
    } else if (status === 'off') {
      fs.writeFileSync('./autoread.json', JSON.stringify({ enabled: false }, null, 2));
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 AUTO READ 〕━━⬣
┃ ❌ Auto read messages DISABLED
╰━━━━━━━━━━━━━━⬣`
      });
    } else {
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 AUTO READ 〕━━⬣
┃ 💡 Usage: ${prefix}autoread on/off
╰━━━━━━━━━━━━━━⬣`
      });
    }
  }
};
