export default {
  name: 'animequote',
  description: 'Random anime quote',
  category: 'fun',
  async execute(sock, msg, args, prefix) {
    const quotes = [
      'Believe in yourself - Naruto',
      'I am the hope of the universe - Goku',
      'People die when they are killed - Shirou',
      'I will be the king of pirates - Luffy'
    ];
    const random = quotes[Math.floor(Math.random() * quotes.length)];
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 ANIME QUOTE 〕━━⬣
┃ 🎌 ${random}
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
