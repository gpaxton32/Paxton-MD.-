export default {
  name: 'autobio',
  description: 'Auto change bio',
  category: 'automation',
  async execute(sock, msg, args, prefix) {
    const fs = require('fs');
    const bios = [
      "PAXTON MD 👑",
      "King of Bots",
      "WhatsApp Bot",
      "Always Online"
    ];
    let index = 0;
    
    setInterval(async () => {
      await sock.updateProfileStatus(bios[index % bios.length]);
      index++;
    }, 3600000);
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 AUTO BIO 〕━━⬣
┃ ✅ Auto bio change ENABLED
┃ 🔄 Changes every hour
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
