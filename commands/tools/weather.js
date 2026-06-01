export default {
  name: 'weather',
  description: 'Get weather info',
  category: 'tools',
  async execute(sock, msg, args, prefix) {
    const city = args.join(' ');
    if (!city) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 WEATHER 〕━━⬣
┃ Usage: ${prefix}weather <city>
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 WEATHER 〕━━⬣
┃ 🌍 ${city}
┃ 🌡️ 22°C
┃ 💨 Sunny
┃ 💧 Humidity: 65%
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
