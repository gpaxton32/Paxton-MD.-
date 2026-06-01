export default {
  name: 'ping2',
  description: 'Extended ping test',
  category: 'fun',
  async execute(sock, msg, args, prefix) {
    const start = Date.now();
    await sock.sendMessage(msg.key.remoteJid, { text: "🏓" });
    const ping1 = Date.now() - start;
    const start2 = Date.now();
    await sock.sendMessage(msg.key.remoteJid, { text: "⚡" });
    const ping2 = Date.now() - start2;
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 PING TEST 〕━━⬣
┃ 🏓 First ping: ${ping1}ms
┃ ⚡ Second ping: ${ping2}ms
┃ 📊 Average: ${(ping1 + ping2) / 2}ms
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
