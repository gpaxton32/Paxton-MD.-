export default {
  name: 'rizz',
  description: 'Get rizz pickup lines',
  category: 'fun',
  async execute(sock, msg, args, prefix) {
    const rizzLines = [
      "Are you a magician? Because whenever I look at you, everyone else disappears ✨",
      "Are you made of copper and tellurium? Because you're Cu-Te 💕",
      "Do you have a map? I keep getting lost in your eyes 🗺️",
      "Are you a Wi-Fi signal? Because I'm feeling a strong connection 📶",
      "Is your name Google? Because you have everything I've been searching for 🔍",
      "Are you a parking ticket? Because you've got FINE written all over you 🎫",
      "Do you believe in love at first sight, or should I walk by again? 👀",
      "Are you a camera? Every time I look at you, I smile 📸",
      "Is your dad a baker? Because you're a cutie pie 🥧",
      "Are you a time traveler? Because I see you in my future ⏰"
    ];
    
    const random = rizzLines[Math.floor(Math.random() * rizzLines.length)];
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 RIZZ 〕━━⬣
┃ 🔥 ${random}
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
