export default {
  name: '8ball',
  description: 'Magic 8-ball',
  category: 'fun',
  async execute(sock, msg, args, prefix) {
    const question = args.join(' ');
    if (!question) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 8BALL 〕━━⬣
┃ 🎱 Ask me a question!
┃ 💡 Usage: ${prefix}8ball Will I win?
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    const answers = ["Yes", "No", "Maybe", "Definitely", "Never", "Ask again later"];
    const answer = answers[Math.floor(Math.random() * answers.length)];
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 8BALL 〕━━⬣
┃ 🎱 Question: ${question}
┃ 💭 Answer: ${answer}
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
