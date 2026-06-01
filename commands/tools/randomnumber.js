export default {
  name: 'randomnumber',
  description: 'Random number generator',
  category: 'tools',
  async execute(sock, msg, args, prefix) {
    const min = parseInt(args[0]) || 1;
    const max = parseInt(args[1]) || 100;
    const num = Math.floor(Math.random() * (max - min + 1)) + min;
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 RANDOM NUMBER 〕━━⬣
┃ 🔢 ${num} (${min}-${max})
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
