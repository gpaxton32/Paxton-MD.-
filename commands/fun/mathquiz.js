export default {
  name: 'mathquiz',
  description: 'Math quiz game',
  category: 'fun',
  async execute(sock, msg, args, prefix) {
    const num1 = Math.floor(Math.random() * 20);
    const num2 = Math.floor(Math.random() * 20);
    const answer = num1 + num2;
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 MATH QUIZ 〕━━⬣
┃ ❓ What is ${num1} + ${num2}?
┃ 💡 Reply with the answer!
╰━━━━━━━━━━━━━━⬣`
    });
    
    global.quiz = { answer, user: msg.key.participant || msg.key.remoteJid };
  }
};
