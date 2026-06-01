export default {
  name: 'kick',
  description: 'Remove member from group',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Group only' });
    
    const mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid;
    if (!mentioned || mentioned.length === 0) {
      return sock.sendMessage(groupId, { text: `╭━━━〔 KICK 〕━━⬣\n┃ Mention user to kick\n╰━━━━━━━━━━━━━━⬣` });
    }
    
    await sock.groupParticipantsUpdate(groupId, [mentioned[0]], 'remove');
    await sock.sendMessage(groupId, { 
      text: `╭━━━〔 KICK 〕━━⬣
┃ Removed @${mentioned[0].split('@')[0]}
╰━━━━━━━━━━━━━━⬣`,
      mentions: [mentioned[0]]
    });
  }
};
