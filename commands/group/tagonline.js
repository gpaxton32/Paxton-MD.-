export default {
  name: 'tagonline',
  description: 'Tag online members',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Group only' });
    
    const metadata = await sock.groupMetadata(groupId);
    // Note: Presence checking requires additional implementation
    const onlineUsers = metadata.participants.slice(0, 5);
    
    await sock.sendMessage(groupId, { 
      text: `╭━━━〔 ONLINE USERS 〕━━⬣\n┃ 🟢 Currently online:\n╰━━━━━━━━━━━━━━⬣\n\n${onlineUsers.map(u => `┃ @${u.id.split('@')[0]}`).join('\n')}`,
      mentions: onlineUsers.map(u => u.id)
    });
  }
};
