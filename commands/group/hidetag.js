export default {
  name: 'hidetag',
  description: 'Tag all members silently',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Group only' });
    
    const text = args.join(' ') || '📢 Hidden tag message';
    const metadata = await sock.groupMetadata(groupId);
    const participants = metadata.participants.map(p => p.id);
    
    await sock.sendMessage(groupId, { 
      text: `╭━━━〔 HIDDEN TAG 〕━━⬣
┃ ${text}
╰━━━━━━━━━━━━━━⬣`,
      mentions: participants
    });
  }
};
