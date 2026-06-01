export default {
  name: 'trivia',
  description: 'Trivia question',
  category: 'fun',
  async execute(sock, msg, args, prefix) {
    const trivia = [
      { q: "What is the capital of France?", a: "Paris" },
      { q: "Who painted the Mona Lisa?", a: "Da Vinci" }
    ];
    const random = trivia[Math.floor(Math.random() * trivia.length)];
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 TRIVIA 〕━━⬣
┃ ❓ ${random.q}
┃ 💡 Answer: ${random.a}
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
