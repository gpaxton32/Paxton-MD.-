export default {
  name: 'decrypt',
  description: 'Decrypt text',
  category: 'tools',
  async execute(sock, msg, args, prefix) {
    const text = args.join(' ');
    if (!text) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 DECRYPT 〕━━⬣
┃ 📝 Usage: ${prefix}decrypt <base64>
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    try {
      const decrypted = Buffer.from(text, 'base64').toString('utf8');
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 DECRYPTED 〕━━⬣
┃ 🔒 Encrypted: ${text}
┃ 🔓 Decrypted: ${decrypted}
╰━━━━━━━━━━━━━━⬣`
      });
    } catch {
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 ERROR 〕━━⬣
┃ ❌ Invalid encrypted text
╰━━━━━━━━━━━━━━⬣`
      });
    }
  }
};
