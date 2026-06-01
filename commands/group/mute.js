export default {
  name: 'mute',
  description: 'Mute group (admin only)',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Group only' });
    
    await sock.groupSettingUpdate(groupId, 'announcement');
    await sock.sendMessage(groupId, { 
      text: `╭━━━〔 MUTE GROUP 〕━━⬣
┃ 🔇 Group has been muted
┃ 👑 Only admins can send messages
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
