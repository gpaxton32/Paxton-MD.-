export default {
  name: 'rizzrank',
  description: 'Check your rizz level',
  category: 'fun',
  async execute(sock, msg, args, prefix) {
    const fs = require('fs');
    const user = msg.key.participant || msg.key.remoteJid;
    const rizzData = JSON.parse(fs.readFileSync('./database/rizz.json', 'utf8') || '{}');
    
    if (!rizzData[user]) {
      rizzData[user] = { level: Math.floor(Math.random() * 100), interactions: 0 };
      fs.writeFileSync('./database/rizz.json', JSON.stringify(rizzData, null, 2));
    }
    
    let rank = rizzData[user].level;
    let emoji = rank < 20 ? '💀' : rank < 40 ? '😐' : rank < 60 ? '😊' : rank < 80 ? '🔥' : '👑';
    let title = rank < 20 ? 'No Rizz' : rank < 40 ? 'Beginner Rizz' : rank < 60 ? 'Mid Rizz' : rank < 80 ? 'High Rizz' : 'Rizz God';
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 RIZZ RANK 〕━━⬣
┃ 👤 @${user.split('@')[0]}
┃ ${emoji} Level: ${rizzData[user].level}%
┃ 🏆 Title: ${title}
┃ 💬 Interactions: ${rizzData[user].interactions}
╰━━━━━━━━━━━━━━⬣`,
      mentions: [user]
    });
  }
};
