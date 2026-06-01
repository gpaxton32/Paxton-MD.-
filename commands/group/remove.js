export default {
  name: 'remove',
  description: 'Remove member from group',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Group only' });
    
    const mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid;
    if (!mentioned) return sock.sendMessage(groupId, { text: `╭━━━〔 REMOVE 〕━━⬣\n┃ Mention user to remove\n╰━━━━━━━━━━━━━━⬣` });
    
    await sock.groupParticipantsUpdate(groupId, [mentioned[0]], 'remove');
    await sock.sendMessage(groupId, { 
      text: `╭━━━〔 REMOVE 〕━━⬣
┃ Removed @${mentioned[0].split('@')[0]}
╰━━━━━━━━━━━━━━⬣`,
      mentions: [mentioned[0]]
    });
  }
};
