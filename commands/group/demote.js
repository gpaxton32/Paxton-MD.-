export default {
  name: 'demote',
  description: 'Demote admin to member',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Groups only' });
    
    const mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid;
    if (!mentioned) return sock.sendMessage(groupId, { text: `⚠️ Mention a user: ${prefix}demote @user` });
    
    await sock.groupParticipantsUpdate(groupId, [mentioned[0]], 'demote');
    await sock.sendMessage(groupId, { text: `⬇️ Demoted @${mentioned[0].split('@')[0]}`, mentions: [mentioned[0]] });
  }
};
