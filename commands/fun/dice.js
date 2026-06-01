export default {
  name: 'dice',
  description: 'Roll multiple dice',
  category: 'fun',
  async execute(sock, msg, args, prefix) {
    const dice = parseInt(args[0]) || 1;
    const sides = parseInt(args[1]) || 6;
    let results = [];
    
    for (let i = 0; i < dice; i++) {
      results.push(Math.floor(Math.random() * sides) + 1);
    }
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 DICE ROLL 〕━━⬣
┃ 🎲 ${dice}d${sides}
┃ 🔢 Results: ${results.join(', ')}
┃ 📊 Total: ${results.reduce((a,b) => a+b, 0)}
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
