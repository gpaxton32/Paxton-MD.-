export default {
  name: 'tagadmins',
  description: 'Tag all admins',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Group only' });
    
    const metadata = await sock.groupMetadata(groupId);
    const admins = metadata.participants.filter(p => p.admin).map(p => p.id);
    const text = args.join(' ') || '📢 Admins needed!';
    
    await sock.sendMessage(groupId, { 
      text: `╭━━━〔 TAG ADMINS 〕━━⬣
┃ ${text}
╰━━━━━━━━━━━━━━⬣`,
      mentions: admins
    });
  }
};
