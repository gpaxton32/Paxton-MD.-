export default {
  name: 'tagall',
  description: 'Tag all members',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Group only' });
    
    const metadata = await sock.groupMetadata(groupId);
    const mentions = metadata.participants.map(p => p.id);
    const text = args.join(' ') || 'Attention everyone!';
    
    await sock.sendMessage(groupId, { 
      text: `╭━━━〔 TAG ALL 〕━━⬣
┃ ${text}
╰━━━━━━━━━━━━━━⬣

${mentions.map(m => `┃ @${m.split('@')[0]}`).join('\n')}

> Paxton MD`,
      mentions
    });
  }
};
