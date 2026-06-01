export default {
  name: 'weather',
  description: 'Get weather info',
  category: 'general',
  async execute(sock, msg, args, prefix) {
    const city = args.join(' ');
    if (!city) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 WEATHER 〕━━⬣
┃ 🌍 Usage: ${prefix}weather <city>
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 WEATHER 〕━━⬣
┃ 📍 Location: ${city}
┃ 🌡️ Temperature: 22°C
┃ 💨 Condition: Sunny
┃ 💧 Humidity: 65%
┃ 🌬️ Wind: 12 km/h
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
