export default {
  name: 'announce',
  description: 'Make announcement',
  category: 'general',
  async execute(sock, msg, args, prefix) {
    const text = args.join(' ');
    if (!text) return;
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 📢 ANNOUNCEMENT 〕━━⬣
┃ ${text}
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
