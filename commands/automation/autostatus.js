export default {
  name: 'autostatus',
  description: 'Auto post status',
  category: 'automation',
  async execute(sock, msg, args, prefix) {
    const text = args.join(' ');
    
    if (!text) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 AUTO STATUS 〕━━⬣
┃ 📝 Usage: ${prefix}autostatus <text>
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    setInterval(async () => {
      await sock.sendMessage('status@broadcast', { text: text });
    }, 86400000);
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 AUTO STATUS 〕━━⬣
┃ ✅ Auto status ENABLED
┃ 📝 Posts daily
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
