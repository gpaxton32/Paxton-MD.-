export default {
  name: 'promote',
  description: 'Promote member to admin',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Groups only' });
    
    const mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid;
    if (!mentioned || mentioned.length === 0) return sock.sendMessage(groupId, { text: `⚠️ Reply to or mention a user: ${prefix}promote @user` });
    
    await sock.groupParticipantsUpdate(groupId, [mentioned[0]], 'promote');
    await sock.sendMessage(groupId, { text: `✅ Promoted @${mentioned[0].split('@')[0]} to admin`, mentions: [mentioned[0]] });
  }
};
