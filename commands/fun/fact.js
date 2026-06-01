export default {
  name: 'fact',
  description: 'Random fact',
  category: 'fun',
  async execute(sock, msg, args, prefix) {
    const facts = [
      "Octopuses have three hearts",
      "Honey never spoils",
      "A day on Venus is longer than a year",
      "Bananas are berries, but strawberries aren't"
    ];
    const random = facts[Math.floor(Math.random() * facts.length)];
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 FACT 〕━━⬣
┃ 📚 ${random}
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
