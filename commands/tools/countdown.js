export default {
  name: 'countdown',
  description: 'Set a countdown timer',
  category: 'tools',
  async execute(sock, msg, args, prefix) {
    const seconds = parseInt(args[0]);
    if (!seconds) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 COUNTDOWN 〕━━⬣
┃ ⏰ Usage: ${prefix}countdown 10
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 COUNTDOWN 〕━━⬣
┃ ⏰ Timer set for ${seconds} seconds
╰━━━━━━━━━━━━━━⬣`
    });
    
    for (let i = seconds; i > 0; i--) {
      if (i <= 5) await sock.sendMessage(msg.key.remoteJid, { text: `⏰ ${i}...` });
      await new Promise(r => setTimeout(r, 1000));
    }
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 TIME'S UP 〕━━⬣
┃ 🔔 Timer finished!
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
