export default {
  name: 'ping',
  description: 'Check bot response',
  category: 'general',
  async execute(sock, msg, args, prefix) {
    const start = Date.now();
    await sock.sendMessage(msg.key.remoteJid, { text: "🏓" });
    const ping = Date.now() - start;
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 PING 〕━━⬣
┃ Response : ${ping}ms
┃ Status   : ${ping < 100 ? '🟢 Excellent' : ping < 200 ? '🟡 Good' : '🔴 Slow'}
┃ Speed    : ${ping < 50 ? '⚡ Lightning' : ping < 150 ? '💨 Fast' : '🐢 Normal'}
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
