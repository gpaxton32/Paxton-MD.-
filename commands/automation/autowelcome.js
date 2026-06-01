export default {
  name: 'autowelcome',
  description: 'Auto welcome new members',
  category: 'automation',
  async execute(sock, msg, args, prefix) {
    const fs = require('fs');
    const status = args[0]?.toLowerCase();
    
    if (status === 'on') {
      fs.writeFileSync('./autowelcome.json', JSON.stringify({ enabled: true }, null, 2));
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 AUTO WELCOME 〕━━⬣
┃ ✅ Auto welcome ENABLED
┃ 👋 Welcomes new members
╰━━━━━━━━━━━━━━⬣`
      });
    } else {
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 AUTO WELCOME 〕━━⬣
┃ 💡 Usage: ${prefix}autowelcome on
╰━━━━━━━━━━━━━━⬣`
      });
    }
  }
};
