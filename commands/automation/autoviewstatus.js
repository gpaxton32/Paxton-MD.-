export default {
  name: 'autoviewstatus',
  description: 'Auto view status updates',
  category: 'automation',
  async execute(sock, msg, args, prefix) {
    const fs = require('fs');
    const status = args[0]?.toLowerCase();
    
    if (status === 'on') {
      fs.writeFileSync('./autoviewstatus.json', JSON.stringify({ enabled: true }, null, 2));
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 AUTO VIEW STATUS 〕━━⬣
┃ ✅ Auto view status ENABLED
╰━━━━━━━━━━━━━━⬣`
      });
    } else if (status === 'off') {
      fs.writeFileSync('./autoviewstatus.json', JSON.stringify({ enabled: false }, null, 2));
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 AUTO VIEW STATUS 〕━━⬣
┃ ❌ Auto view status DISABLED
╰━━━━━━━━━━━━━━⬣`
      });
    } else {
      const data = JSON.parse(fs.readFileSync('./autoviewstatus.json', 'utf8') || '{"enabled":false}');
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 AUTO VIEW STATUS 〕━━⬣
┃ 📊 Status: ${data.enabled ? '🟢 ON' : '🔴 OFF'}
┃ 💡 Usage: ${prefix}autoviewstatus on/off
╰━━━━━━━━━━━━━━⬣`
      });
    }
  }
};
