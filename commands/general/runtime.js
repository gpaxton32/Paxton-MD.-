export default {
  name: 'runtime',
  description: 'Bot uptime',
  category: 'general',
  aliases: ['uptime'],
  async execute(sock, msg, args, prefix) {
    const uptime = process.uptime();
    const days = Math.floor(uptime / 86400);
    const hours = Math.floor((uptime % 86400) / 3600);
    const minutes = Math.floor((uptime % 3600) / 60);
    const seconds = Math.floor(uptime % 60);
    const memory = Math.round(process.memoryUsage().rss / 1024 / 1024);
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 RUNTIME 〕━━⬣
┃ 📆 Days    : ${days}d
┃ ⏰ Hours   : ${hours}h
┃ ⏱️ Minutes : ${minutes}m
┃ ⏲️ Seconds : ${seconds}s
┃ 💾 Memory  : ${memory}MB
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
