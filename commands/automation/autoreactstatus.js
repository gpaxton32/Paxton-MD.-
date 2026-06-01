export default {
  name: 'autoreactstatus',
  description: 'Auto react to status updates',
  category: 'automation',
  async execute(sock, msg, args, prefix) {
    const fs = require('fs');
    const status = args[0]?.toLowerCase();
    
    if (status === 'on') {
      fs.writeFileSync('./autoreactstatus.json', JSON.stringify({ enabled: true }, null, 2));
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 AUTO REACT STATUS 〕━━⬣
┃ ✅ Auto react to status ENABLED
┃ 👑 Bot will react with 👑
╰━━━━━━━━━━━━━━⬣`
      });
    } else if (status === 'off') {
      fs.writeFileSync('./autoreactstatus.json', JSON.stringify({ enabled: false }, null, 2));
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 AUTO REACT STATUS 〕━━⬣
┃ ❌ Auto react to status DISABLED
╰━━━━━━━━━━━━━━⬣`
      });
    } else {
      const data = JSON.parse(fs.readFileSync('./autoreactstatus.json', 'utf8') || '{"enabled":false}');
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 AUTO REACT STATUS 〕━━⬣
┃ 📊 Status: ${data.enabled ? '🟢 ON' : '🔴 OFF'}
┃ 💡 Usage: ${prefix}autoreactstatus on/off
╰━━━━━━━━━━━━━━⬣`
      });
    }
  }
};
