export default {
  name: 'short',
  description: 'Shorten URL',
  category: 'tools',
  async execute(sock, msg, args, prefix) {
    const url = args[0];
    if (!url) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 URL SHORTENER 〕━━⬣
┃ 📝 Usage: ${prefix}short <url>
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    try {
      const response = await fetch(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(url)}`);
      const short = await response.text();
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 SHORT URL 〕━━⬣
┃ 🔗 Original: ${url.substring(0, 40)}...
┃ 📎 Short: ${short}
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
      });
    } catch {
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 ERROR 〕━━⬣
┃ ❌ Failed to shorten URL
╰━━━━━━━━━━━━━━⬣`
      });
    }
  }
};
