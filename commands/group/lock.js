export default {
  name: 'lock',
  description: 'Lock group (admin only)',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Group only' });
    
    await sock.groupSettingUpdate(groupId, 'locked');
    await sock.sendMessage(groupId, { 
      text: `╭━━━〔 LOCK GROUP 〕━━⬣
┃ 🔒 Group settings locked
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
