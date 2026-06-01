export default {
  name: 'speed',
  description: 'Bot speed test',
  category: 'general',
  async execute(sock, msg, args, prefix) {
    const start = Date.now();
    await sock.sendMessage(msg.key.remoteJid, { text: "⚡" });
    const ping = Date.now() - start;
    
    let grade = ping < 50 ? '⚡ Lightning' : ping < 100 ? '💨 Fast' : '🐢 Normal';
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 SPEED TEST 〕━━⬣
┃ 📡 Response: ${ping}ms
┃ 🏆 Grade   : ${grade}
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
