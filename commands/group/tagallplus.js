export default {
  name: 'tagallplus',
  description: 'Tag all with custom message',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Group only' });
    
    const message = args.join(' ') || 'Attention everyone!';
    const metadata = await sock.groupMetadata(groupId);
    const participants = metadata.participants;
    
    let text = `╭━━━〔 TAG ALL 〕━━⬣\n┃ 📢 ${message}\n╰━━━━━━━━━━━━━━⬣\n\n`;
    participants.forEach(p => {
      text += `┃ @${p.id.split('@')[0]}\n`;
    });
    
    await sock.sendMessage(groupId, { 
      text: text,
      mentions: participants.map(p => p.id)
    });
  }
};
