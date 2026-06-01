export default {
  name: 'toprank',
  description: 'Top ranked users',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const fs = require('fs');
    const levels = JSON.parse(fs.readFileSync('./database/leveling.json', 'utf8') || '{}');
    const sorted = Object.entries(levels).sort((a, b) => b[1].xp - a[1].xp).slice(0, 10);
    
    let text = `╭━━━〔 TOP RANK 〕━━⬣\n`;
    sorted.forEach(([user, data], i) => {
      text += `┃ ${i+1}. @${user.split('@')[0]} - Lvl ${data.level}\n`;
    });
    text += `╰━━━━━━━━━━━━━━⬣`;
    
    await sock.sendMessage(msg.key.remoteJid, { text: text });
  }
};
