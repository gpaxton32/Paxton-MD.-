export default {
  name: 'encrypt',
  description: 'Encrypt text',
  category: 'tools',
  async execute(sock, msg, args, prefix) {
    const text = args.join(' ');
    if (!text) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 ENCRYPT 〕━━⬣
┃ 📝 Usage: ${prefix}encrypt <text>
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    const encrypted = Buffer.from(text).toString('base64');
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 ENCRYPTED 〕━━⬣
┃ 🔐 Original: ${text}
┃ 🔒 Encrypted: ${encrypted}
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
