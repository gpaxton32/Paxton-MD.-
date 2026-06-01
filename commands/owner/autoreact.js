export default {
  name: 'autoreact',
  description: 'Auto react to all messages',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const status = args[0]?.toLowerCase();
    const fs = require('fs');
    
    if (status === 'on') {
      global.AUTO_REACT_ALL = true;
      fs.writeFileSync('./autoreact.json', JSON.stringify({ enabled: true, updated: Date.now() }, null, 2));
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 AUTO REACT 〕━━⬣
┃ ✅ Auto-react ACTIVATED
┃ 📝 Bot will react to all messages with 👑
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
      });
    } else if (status === 'off') {
      global.AUTO_REACT_ALL = false;
      fs.writeFileSync('./autoreact.json', JSON.stringify({ enabled: false, updated: Date.now() }, null, 2));
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 AUTO REACT 〕━━⬣
┃ ❌ Auto-react DEACTIVATED
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
      });
    } else {
      const isEnabled = global.AUTO_REACT_ALL || false;
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 AUTO REACT 〕━━⬣
┃ 📊 Status: ${isEnabled ? '🟢 ON' : '🔴 OFF'}
┃ 💡 Usage: ${prefix}autoreact on/off
┃ 👑 Reacts with crown emoji
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
      });
    }
  }
};
