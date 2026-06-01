export default {
  name: 'antidelete',
  description: 'Track deleted messages in group',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Group only' });
    
    const action = args[0]?.toLowerCase();
    
    if (action === 'on') {
      global.antideleteGroups = global.antideleteGroups || new Set();
      global.antideleteGroups.add(groupId);
      await sock.sendMessage(groupId, { 
        text: `╭━━━〔 ANTI DELETE 〕━━⬣
┃ 🛡️ Anti-delete ACTIVATED in this group
┃ 📝 Deleted messages will be tracked
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
      });
    } else if (action === 'off') {
      global.antideleteGroups?.delete(groupId);
      await sock.sendMessage(groupId, { 
        text: `╭━━━〔 ANTI DELETE 〕━━⬣
┃ 🔓 Anti-delete DEACTIVATED in this group
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
      });
    } else {
      const isActive = global.antideleteGroups?.has(groupId);
      await sock.sendMessage(groupId, { 
        text: `╭━━━〔 ANTI DELETE 〕━━⬣
┃ 📊 Status: ${isActive ? '🟢 ACTIVE' : '🔴 INACTIVE'}
┃ 💡 Usage: ${prefix}antidelete on/off
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
      });
    }
  }
};
