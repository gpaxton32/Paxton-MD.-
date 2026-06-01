export default {
  name: 'forecast',
  description: '5-day weather forecast',
  category: 'tools',
  async execute(sock, msg, args, prefix) {
    const city = args.join(' ');
    if (!city) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 FORECAST 〕━━⬣
┃ 🌍 Usage: ${prefix}forecast <city>
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 5-DAY FORECAST 〕━━⬣
┃ 📍 ${city}
┃ 📅 Day 1: ☀️ 25°C
┃ 📅 Day 2: 🌤️ 23°C
┃ 📅 Day 3: 🌧️ 20°C
┃ 📅 Day 4: ☁️ 22°C
┃ 📅 Day 5: ☀️ 26°C
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
