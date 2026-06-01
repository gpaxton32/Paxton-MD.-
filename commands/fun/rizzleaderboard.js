export default {
  name: 'rizzleaderboard',
  description: 'Top rizz users',
  category: 'fun',
  async execute(sock, msg, args, prefix) {
    const fs = require('fs');
    const rizzData = JSON.parse(fs.readFileSync('./database/rizz.json', 'utf8') || '{}');
    const sorted = Object.entries(rizzData).sort((a, b) => b[1].level - a[1].level).slice(0, 10);
    
    let text = `╭━━━〔 RIZZ LEADERBOARD 〕━━⬣\n`;
    sorted.forEach(([user, data], i) => {
      text += `┃ ${i+1}. @${user.split('@')[0]} - ${data.level}%\n`;
    });
    text += `╰━━━━━━━━━━━━━━⬣`;
    
    await sock.sendMessage(msg.key.remoteJid, { text: text });
  }
};
