export default {
  name: 'unmute',
  description: 'Unmute group (admin only)',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Group only' });
    
    await sock.groupSettingUpdate(groupId, 'not_announcement');
    await sock.sendMessage(groupId, { 
      text: `╭━━━〔 UNMUTE GROUP 〕━━⬣
┃ 🔊 Group has been unmuted
┃ 💬 All members can send messages
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
