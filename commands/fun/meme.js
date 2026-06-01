export default {
  name: 'meme',
  description: 'Random meme',
  category: 'fun',
  async execute(sock, msg, args, prefix) {
    const memes = [
      "https://i.imgflip.com/1bij.jpg",
      "https://i.imgflip.com/26am.jpg",
      "https://i.imgflip.com/1otk96.jpg",
      "https://i.imgflip.com/1e7ql7.jpg"
    ];
    const random = memes[Math.floor(Math.random() * memes.length)];
    await sock.sendMessage(msg.key.remoteJid, { 
      image: { url: random }, 
      caption: `╭━━━〔 MEME 〕━━⬣
┃ 🎭 Here's your daily meme
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
