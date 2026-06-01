export default {
  name: 'qr',
  description: 'Generate QR code',
  category: 'tools',
  async execute(sock, msg, args, prefix) {
    const text = args.join(' ');
    if (!text) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 QR 〕━━⬣
┃ Usage: ${prefix}qr <text or url>
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(text)}`;
    await sock.sendMessage(msg.key.remoteJid, { 
      image: { url: qrUrl }, 
      caption: `╭━━━〔 QR CODE 〕━━⬣
┃ 📱 ${text}
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
