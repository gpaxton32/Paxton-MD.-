export default {
  name: 'location',
  description: 'Send location',
  category: 'tools',
  async execute(sock, msg, args, prefix) {
    const lat = parseFloat(args[0]);
    const lon = parseFloat(args[1]);
    const name = args.slice(2).join(' ') || '📍 Location';
    
    if (isNaN(lat) || isNaN(lon)) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 LOCATION 〕━━⬣
┃ 📍 Usage: ${prefix}location -1.2921 36.8219 Nairobi
┃ 💡 Example: ${prefix}location -1.2921 36.8219 Kenya
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    await sock.sendMessage(msg.key.remoteJid, {
      location: {
        degreesLatitude: lat,
        degreesLongitude: lon,
        name: name
      }
    });
  }
};
