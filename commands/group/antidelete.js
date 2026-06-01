export default {
  name: 'antidelete',
  description: 'Track deleted messages',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Group only' });
    
    const fs = require('fs');
    const antidelete = JSON.parse(fs.readFileSync('./antidelete.json', 'utf-8') || '{}');
    
    const status = args[0]?.toLowerCase();
    
    if (status === 'on') {
      antidelete[groupId] = true;
      fs.writeFileSync('./antidelete.json', JSON.stringify(antidelete, null, 2));
      await sock.sendMessage(groupId, { 
        text: `╭━━━〔 ANTI DELETE 〕━━⬣
┃ 🛡️ Anti-delete ACTIVATED
┃ 📝 Deleted messages will be shown
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
      });
    } else if (status === 'off') {
      antidelete[groupId] = false;
      fs.writeFileSync('./antidelete.json', JSON.stringify(antidelete, null, 2));
      await sock.sendMessage(groupId, { 
        text: `╭━━━〔 ANTI DELETE 〕━━⬣
┃ 🔓 Anti-delete DEACTIVATED
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
      });
    } else {
      const isEnabled = antidelete[groupId] || false;
      await sock.sendMessage(groupId, { 
        text: `╭━━━〔 ANTI DELETE 〕━━⬣
┃ 📊 Status: ${isEnabled ? '🟢 ON' : '🔴 OFF'}
┃ 💡 Usage: ${prefix}antidelete on/off
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
      });
    }
  }
};
