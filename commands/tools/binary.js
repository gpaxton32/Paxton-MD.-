export default {
  name: 'binary',
  description: 'Convert text to binary',
  category: 'tools',
  async execute(sock, msg, args, prefix) {
    const text = args.join(' ');
    if (!text) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 BINARY 〕━━⬣
┃ 📝 Usage: ${prefix}binary Hello
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    const binary = text.split('').map(c => c.charCodeAt(0).toString(2).padStart(8, '0')).join(' ');
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 BINARY 〕━━⬣
┃ 📝 Text: ${text}
┃ 🔢 Binary: ${binary.substring(0, 100)}...
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
