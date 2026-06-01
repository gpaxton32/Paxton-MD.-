export default {
  name: 'truth',
  description: 'Truth question',
  category: 'fun',
  async execute(sock, msg, args, prefix) {
    const truths = [
      "What's your biggest fear?",
      "What's a secret you've never told anyone?",
      "What's your biggest regret?"
    ];
    const random = truths[Math.floor(Math.random() * truths.length)];
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 TRUTH 〕━━⬣
┃ 💬 ${random}
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
