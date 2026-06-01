export default {
  name: 'leveling',
  description: 'Toggle leveling system',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Group only' });
    
    const status = args[0]?.toLowerCase();
    const fs = require('fs');
    const levels = JSON.parse(fs.readFileSync('./leveling.json', 'utf-8') || '{}');
    
    if (status === 'on') {
      levels[groupId] = { enabled: true };
      fs.writeFileSync('./leveling.json', JSON.stringify(levels, null, 2));
      await sock.sendMessage(groupId, { 
        text: `╭━━━〔 LEVELING 〕━━⬣
┃ 📊 Leveling system ACTIVATED
┃ ⭐ Users gain XP by chatting
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
      });
    } else if (status === 'off') {
      levels[groupId] = { enabled: false };
      fs.writeFileSync('./leveling.json', JSON.stringify(levels, null, 2));
      await sock.sendMessage(groupId, { 
        text: `╭━━━〔 LEVELING 〕━━⬣
┃ 📊 Leveling system DEACTIVATED
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
      });
    } else {
      const isEnabled = levels[groupId]?.enabled || false;
      await sock.sendMessage(groupId, { 
        text: `╭━━━〔 LEVELING 〕━━⬣
┃ 📊 Status: ${isEnabled ? '🟢 ON' : '🔴 OFF'}
┃ 💡 Usage: ${prefix}leveling on/off
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
      });
    }
  }
};
