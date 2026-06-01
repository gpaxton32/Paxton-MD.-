export default {
  name: 'mode',
  description: 'Set bot mode (public/private/group)',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const mode = args[0]?.toLowerCase();
    const fs = require('fs');
    
    if (mode === 'public') {
      global.BOT_MODE = 'public';
      fs.writeFileSync('./botmode.json', JSON.stringify({ mode: 'public', updated: Date.now() }, null, 2));
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 BOT MODE 〕━━⬣
┃ 🌍 Mode set to: PUBLIC
┃ ✅ Anyone can use commands
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
      });
    } else if (mode === 'private') {
      global.BOT_MODE = 'private';
      fs.writeFileSync('./botmode.json', JSON.stringify({ mode: 'private', updated: Date.now() }, null, 2));
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 BOT MODE 〕━━⬣
┃ 🔒 Mode set to: PRIVATE
┃ 👑 Only owner can use commands
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
      });
    } else if (mode === 'group') {
      global.BOT_MODE = 'group';
      fs.writeFileSync('./botmode.json', JSON.stringify({ mode: 'group', updated: Date.now() }, null, 2));
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 BOT MODE 〕━━⬣
┃ 👥 Mode set to: GROUP ONLY
┃ ✅ Commands work only in groups
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
      });
    } else {
      const currentMode = global.BOT_MODE || 'public';
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 BOT MODE 〕━━⬣
┃ 📊 Current mode: ${currentMode.toUpperCase()}
┃ 💡 Usage: ${prefix}mode public/private/group
┃ 
┃ • public - Everyone can use
┃ • private - Only owner
┃ • group - Group only
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
      });
    }
  }
};
