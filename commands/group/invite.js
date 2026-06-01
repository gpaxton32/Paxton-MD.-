export default {
  name: 'invite',
  description: 'Get group invite link',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Group only' });
    
    const code = await sock.groupInviteCode(groupId);
    const link = `https://chat.whatsapp.com/${code}`;
    
    await sock.sendMessage(groupId, { 
      text: `╭━━━〔 INVITE LINK 〕━━⬣
┃ 🔗 ${link}
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
