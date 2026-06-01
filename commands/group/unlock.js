export default {
  name: 'unlock',
  description: 'Unlock group (admin only)',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Group only' });
    
    await sock.groupSettingUpdate(groupId, 'unlocked');
    await sock.sendMessage(groupId, { 
      text: `╭━━━〔 UNLOCK GROUP 〕━━⬣
┃ 🔓 Group settings unlocked
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
