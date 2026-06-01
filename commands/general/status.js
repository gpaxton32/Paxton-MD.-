export default {
  name: 'status',
  description: 'Bot system status',
  category: 'general',
  async execute(sock, msg, args, prefix) {
    const uptime = process.uptime();
    const hours = Math.floor(uptime / 3600);
    const minutes = Math.floor((uptime % 3600) / 60);
    const memory = Math.round(process.memoryUsage().rss / 1024 / 1024);
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 SYSTEM STATUS 〕━━⬣
┃ 🤖 Bot     : PAXTON MD
┃ ⏰ Uptime  : ${hours}h ${minutes}m
┃ 💾 Memory  : ${memory}MB
┃ 📡 Status  : 🟢 Online
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
