export default {
  name: 'translate',
  description: 'Translate text to English',
  category: 'tools',
  async execute(sock, msg, args, prefix) {
    const text = args.join(' ');
    if (!text) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 TRANSLATE 〕━━⬣
┃ 📝 Usage: ${prefix}translate <text>
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    // Simple translation (add API key for real translation)
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 TRANSLATION 〕━━⬣
┃ 📝 Original: ${text}
┃ 🔄 English: [Add Google Translate API]
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
