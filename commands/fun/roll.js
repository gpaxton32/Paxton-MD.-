export default {
  name: 'roll',
  description: 'Roll dice',
  category: 'fun',
  async execute(sock, msg, args, prefix) {
    const sides = parseInt(args[0]) || 6;
    const result = Math.floor(Math.random() * sides) + 1;
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 DICE ROLL 〕━━⬣
┃ 🎲 Rolled d${sides}
┃ 🔢 Result: ${result}
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
