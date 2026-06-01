export default {
  name: 'viewonce',
  description: 'Save view once message 🥺',
  category: 'tools',
  aliases: ['vo'],
  async execute(sock, msg, args, prefix) {
    const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
    
    if (!quoted) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 VIEW ONCE 〕━━⬣
┃ 🥺 Reply to a view once message
┃ 📝 Usage: ${prefix}viewonce
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    const viewOnceMsg = quoted.viewOnceMessageV2 || quoted.viewOnceMessage;
    const media = viewOnceMsg?.message?.imageMessage || viewOnceMsg?.message?.videoMessage;
    
    if (!media) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 ERROR 〕━━⬣
┃ ❌ Not a view once message
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    const buffer = await sock.downloadMediaMessage({ message: viewOnceMsg });
    
    if (media.mimetype.startsWith('image')) {
      await sock.sendMessage(msg.key.remoteJid, { 
        image: buffer, 
        caption: `╭━━━〔 SAVED 〕━━⬣\n┃ 🥺 View once image saved\n╰━━━━━━━━━━━━━━⬣`
      });
    } else {
      await sock.sendMessage(msg.key.remoteJid, { 
        video: buffer, 
        caption: `╭━━━〔 SAVED 〕━━⬣\n┃ 🥺 View once video saved\n╰━━━━━━━━━━━━━━⬣`
      });
    }
  }
};
