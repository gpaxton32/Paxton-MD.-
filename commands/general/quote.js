export default {
  name: 'quote',
  description: 'Random quotes',
  category: 'general',
  async execute(sock, msg, args, prefix) {
    const quotes = [
      "Code like a king 👑",
      "Paxton MD - Built different 💪",
      "Speed is power ⚡",
      "Your favorite bot 🤖",
      "Precision meets performance 🎯",
      "Powered by passion ❤️",
      "King of bots 👑",
      "Born to dominate 💀"
    ];
    const random = quotes[Math.floor(Math.random() * quotes.length)];
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 QUOTE 〕━━⬣
┃ 💭 ${random}
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
