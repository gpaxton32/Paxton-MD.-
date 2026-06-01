export default {
  name: 'rank',
  description: 'Check your rank',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const fs = require('fs');
    const user = msg.key.participant || msg.key.remoteJid;
    const levels = JSON.parse(fs.readFileSync('./database/leveling.json', 'utf8') || '{}');
    const userData = levels[user] || { xp: 0, level: 1 };
    
    const ranks = ['🗿 Noob', '⭐ Member', '🌟🌟 Elite', '👑 Pro', '💎 Legend', '🦇 Vampire Lord'];
    const rank = ranks[Math.min(Math.floor(userData.level / 10), ranks.length - 1)];
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 RANK 〕━━⬣
┃ 👤 User: @${user.split('@')[0]}
┃ 📊 Level: ${userData.level}
┃ ⭐ XP: ${userData.xp}
┃ 🏆 Rank: ${rank}
╰━━━━━━━━━━━━━━⬣`,
      mentions: [user]
    });
  }
};
