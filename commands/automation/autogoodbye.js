export default {
  name: 'autogoodbye',
  description: 'Auto goodbye leaving members',
  category: 'automation',
  async execute(sock, msg, args, prefix) {
    const fs = require('fs');
    const status = args[0]?.toLowerCase();
    
    if (status === 'on') {
      fs.writeFileSync('./autogoodbye.json', JSON.stringify({ enabled: true }, null, 2));
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 AUTO GOODBYE 〕━━⬣
┃ ✅ Auto goodbye ENABLED
┃ 👋 Says goodbye to leaving members
╰━━━━━━━━━━━━━━⬣`
      });
    } else {
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 AUTO GOODBYE 〕━━⬣
┃ 💡 Usage: ${prefix}autogoodbye on
╰━━━━━━━━━━━━━━⬣`
      });
    }
  }
};
