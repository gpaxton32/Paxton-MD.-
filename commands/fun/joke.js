export default {
  name: 'joke',
  description: 'Random joke',
  category: 'fun',
  async execute(sock, msg, args, prefix) {
    const jokes = [
      "Why don't programmers like nature? It has too many bugs!",
      "What do you call a fake noodle? An impasta!",
      "Why did the scarecrow win an award? He was outstanding in his field!"
    ];
    const random = jokes[Math.floor(Math.random() * jokes.length)];
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 JOKE 〕━━⬣
┃ 😂 ${random}
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
