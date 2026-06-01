export default {
  name: 'botsettings',
  description: 'View bot settings',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const fs = require('fs');
    
    const mode = global.BOT_MODE || 'public';
    const autoreact = global.AUTO_REACT_ALL || false;
    const botName = global.BOT_NAME || 'PAXTON MD';
    const footer = global.BOT_FOOTER || 'PAXTON MD - KING OF BOTS 👑';
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 BOT SETTINGS 〕━━⬣
┃ 🤖 Bot Name: ${botName}
┃ 🔰 Mode: ${mode.toUpperCase()}
┃ 👑 Auto React: ${autoreact ? 'ON' : 'OFF'}
┃ 💬 Prefix: ${prefix}
┃ 📝 Footer: ${footer.substring(0, 30)}...
╰━━━━━━━━━━━━━━⬣
      
> Use ${prefix}setbotname, ${prefix}mode, ${prefix}autoreact to change
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
