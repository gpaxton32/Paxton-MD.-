export default {
  name: 'spam',
  description: 'Spam user (Premium)',
  category: 'premium',
  premiumOnly: true,
  async execute(sock, msg, args, prefix) {
    const mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid;
    const target = mentioned ? mentioned[0] : null;
    const count = parseInt(args[1]) || 20;
    
    if (!target) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 SPAM 〕━━⬣
┃ 📝 Usage: ${prefix}spam @user 50
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    for (let i = 0; i < count; i++) {
      await sock.sendMessage(target, { text: `⚠️ SPAM #${i+1}` });
      await new Promise(r => setTimeout(r, 300));
    }
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 SPAM COMPLETE 〕━━⬣
┃ ✅ Spammed ${count} times
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
