export default {
  name: 'flip',
  description: 'Flip a coin',
  category: 'fun',
  async execute(sock, msg, args, prefix) {
    const result = Math.random() < 0.5 ? 'HEADS' : 'TAILS';
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 COIN FLIP 〕━━⬣
┃ 🪙 Result: ${result}
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
