export default {
  name: 'dare',
  description: 'Dare challenge',
  category: 'fun',
  async execute(sock, msg, args, prefix) {
    const dares = [
      "Send a random sticker",
      "Say something nice to someone",
      "Send your favorite meme"
    ];
    const random = dares[Math.floor(Math.random() * dares.length)];
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 DARE 〕━━⬣
┃ ⚡ I dare you to: ${random}
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
