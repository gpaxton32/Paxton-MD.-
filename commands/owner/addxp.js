export default {
  name: 'addxp',
  description: 'Add XP to user',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const fs = require('fs');
    const mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid;
    const user = mentioned ? mentioned[0] : args[0];
    const xp = parseInt(args[1]) || 100;
    
    if (!user) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 ADD XP 〕━━⬣
┃ 📝 Usage: ${prefix}addxp @user 100
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    const levels = JSON.parse(fs.readFileSync('./database/leveling.json', 'utf8') || '{}');
    if (!levels[user]) levels[user] = { xp: 0, level: 1 };
    levels[user].xp += xp;
    
    const newLevel = Math.floor(levels[user].xp / 1000) + 1;
    if (newLevel > levels[user].level) levels[user].level = newLevel;
    
    fs.writeFileSync('./database/leveling.json', JSON.stringify(levels, null, 2));
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 XP ADDED 〕━━⬣
┃ ✅ Added ${xp} XP to @${user.split('@')[0]}
┃ 📊 New level: ${levels[user].level}
╰━━━━━━━━━━━━━━⬣`,
      mentions: [user]
    });
  }
};
