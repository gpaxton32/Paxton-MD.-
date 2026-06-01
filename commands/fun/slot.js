export default {
  name: 'slot',
  description: 'Slot machine',
  category: 'fun',
  async execute(sock, msg, args, prefix) {
    const emojis = ['🍒', '🍋', '🍊', '🍉', '⭐', '💎'];
    const slot1 = emojis[Math.floor(Math.random() * emojis.length)];
    const slot2 = emojis[Math.floor(Math.random() * emojis.length)];
    const slot3 = emojis[Math.floor(Math.random() * emojis.length)];
    
    let result = 'YOU LOST! 😢';
    if (slot1 === slot2 && slot2 === slot3) result = 'JACKPOT! 🎉';
    else if (slot1 === slot2 || slot2 === slot3 || slot1 === slot3) result = 'YOU WON! 🎊';
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 SLOT MACHINE 〕━━⬣
┃ 🎰 ${slot1} | ${slot2} | ${slot3}
┃ 📊 ${result}
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
