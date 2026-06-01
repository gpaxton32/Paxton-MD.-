export default {
  name: 'votekick',
  description: 'Vote to kick member',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Group only' });
    
    const mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid;
    if (!mentioned) return sock.sendMessage(groupId, { text: `Mention user: ${prefix}votekick @user` });
    
    if (!global.votes) global.votes = {};
    const voteId = `${groupId}_${mentioned[0]}`;
    
    if (!global.votes[voteId]) {
      global.votes[voteId] = { votes: [], target: mentioned[0], start: Date.now() };
    }
    
    const voter = msg.key.participant || msg.key.remoteJid;
    if (global.votes[voteId].votes.includes(voter)) {
      return sock.sendMessage(groupId, { text: '❌ You already voted!' });
    }
    
    global.votes[voteId].votes.push(voter);
    const voteCount = global.votes[voteId].votes.length;
    const metadata = await sock.groupMetadata(groupId);
    const total = metadata.participants.length;
    
    if (voteCount > total / 2) {
      await sock.groupParticipantsUpdate(groupId, [mentioned[0]], 'remove');
      await sock.sendMessage(groupId, { 
        text: `╭━━━〔 VOTE KICK 〕━━⬣
┃ ✅ @${mentioned[0].split('@')[0]} has been kicked
┃ 📊 Votes: ${voteCount}/${total}
╰━━━━━━━━━━━━━━⬣`,
        mentions: [mentioned[0]]
      });
      delete global.votes[voteId];
    } else {
      await sock.sendMessage(groupId, { 
        text: `╭━━━〔 VOTE KICK 〕━━⬣
┃ 🗳️ Vote to kick @${mentioned[0].split('@')[0]}
┃ 📊 Votes: ${voteCount}/${Math.floor(total/2)} needed
╰━━━━━━━━━━━━━━⬣`,
        mentions: [mentioned[0]]
      });
    }
  }
};
