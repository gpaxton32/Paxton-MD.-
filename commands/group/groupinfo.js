export default {
  name: 'groupinfo',
  description: 'Get group information',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Not a group' });
    
    const metadata = await sock.groupMetadata(groupId);
    const admins = metadata.participants.filter(p => p.admin).length;
    
    await sock.sendMessage(groupId, { 
      text: `╭━━━〔 GROUP INFO 〕━━⬣
┃ Name    : ${metadata.subject}
┃ Members : ${metadata.participants.length}
┃ Admins  : ${admins}
┃ Created : ${new Date(metadata.creation * 1000).toLocaleDateString()}
┃ Locked  : ${metadata.announce ? 'Yes' : 'No'}
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
