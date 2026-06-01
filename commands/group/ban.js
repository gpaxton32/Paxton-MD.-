export default {
  name: 'ban',
  description: 'Ban member from group',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Group only' });
    
    const mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid;
    if (!mentioned) return sock.sendMessage(groupId, { text: `Mention user: ${prefix}ban @user` });
    
    await sock.groupParticipantsUpdate(groupId, [mentioned[0]], 'remove');
    await sock.sendMessage(groupId, { text: `✅ Banned @${mentioned[0].split('@')[0]}`, mentions: [mentioned[0]] });
  }
};
