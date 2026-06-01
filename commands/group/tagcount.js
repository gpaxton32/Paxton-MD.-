export default {
  name: 'tagcount',
  description: 'Count members to tag',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Group only' });
    
    const metadata = await sock.groupMetadata(groupId);
    
    await sock.sendMessage(groupId, { 
      text: `╭━━━〔 TAG COUNT 〕━━⬣
┃ 👥 Total members: ${metadata.participants.length}
┃ 👑 Admins: ${metadata.participants.filter(p => p.admin).length}
┃ 💀 Would tag ${metadata.participants.length} users
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
