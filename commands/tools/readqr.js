export default {
  name: 'readqr',
  description: 'Read QR code from image',
  category: 'tools',
  async execute(sock, msg, args, prefix) {
    const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
    const image = quoted?.imageMessage || msg.message?.imageMessage;
    
    if (!image) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 READ QR 〕━━⬣
┃ 📝 Reply to a QR code image
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 QR READER 〕━━⬣
┃ 📱 QR code detected
┃ ⚠️ Add qr-reader library for full feature
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
