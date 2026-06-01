export default {
  name: 'rizzbattle',
  description: 'Battle with rizz',
  category: 'fun',
  async execute(sock, msg, args, prefix) {
    const mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid;
    const opponent = mentioned ? mentioned[0] : null;
    
    if (!opponent) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 RIZZ BATTLE 〕━━⬣
┃ 📝 Challenge someone: ${prefix}rizzbattle @user
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    const user = msg.key.participant || msg.key.remoteJid;
    const userRizz = Math.floor(Math.random() * 100);
    const oppRizz = Math.floor(Math.random() * 100);
    const winner = userRizz > oppRizz ? user : opponent;
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 RIZZ BATTLE 〕━━⬣
┃ 👑 @${user.split('@')[0]} vs @${opponent.split('@')[0]}
┃ 🔥 Score: ${userRizz}% - ${oppRizz}%
┃ 🏆 Winner: @${winner.split('@')[0]}
╰━━━━━━━━━━━━━━⬣`,
      mentions: [user, opponent]
    });
  }
};
