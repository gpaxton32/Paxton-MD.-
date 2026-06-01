export default {
  name: 'antispam',
  description: 'Prevent spam in group',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const fs = require('fs');
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Group only' });
    
    const status = args[0]?.toLowerCase();
    const antispam = JSON.parse(fs.readFileSync('./database/antispam.json', 'utf8'));
    
    if (status === 'on') {
      antispam.enabled = true;
      fs.writeFileSync('./database/antispam.json', JSON.stringify(antispam, null, 2));
      await sock.sendMessage(groupId, { 
        text: `╭━━━〔 ANTI SPAM 〕━━⬣
┃ 🛡️ Anti-spam ACTIVATED
┃ 📊 Max 5 messages per 10 seconds
╰━━━━━━━━━━━━━━⬣`
      });
    } else if (status === 'off') {
      antispam.enabled = false;
      fs.writeFileSync('./database/antispam.json', JSON.stringify(antispam, null, 2));
      await sock.sendMessage(groupId, { 
        text: `╭━━━〔 ANTI SPAM 〕━━⬣
┃ 🛡️ Anti-spam DEACTIVATED
╰━━━━━━━━━━━━━━⬣`
      });
    } else {
      await sock.sendMessage(groupId, { 
        text: `╭━━━〔 ANTI SPAM 〕━━⬣
┃ 📊 Status: ${antispam.enabled ? '🟢 ON' : '🔴 OFF'}
┃ 💡 Usage: ${prefix}antispam on/off
╰━━━━━━━━━━━━━━⬣`
      });
    }
  }
};
