export default {
  name: 'tagrandom',
  description: 'Tag a random member',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Group only' });
    
    const metadata = await sock.groupMetadata(groupId);
    const randomUser = metadata.participants[Math.floor(Math.random() * metadata.participants.length)];
    
    await sock.sendMessage(groupId, { 
      text: `╭━━━〔 RANDOM TAG 〕━━⬣
┃ 🎲 Randomly selected: @${randomUser.id.split('@')[0]}
╰━━━━━━━━━━━━━━⬣`,
      mentions: [randomUser.id]
    });
  }
};
