export default {
  name: 'autoreply',
  description: 'Auto reply to keywords',
  category: 'automation',
  async execute(sock, msg, args, prefix) {
    const fs = require('fs');
    const keyword = args[0];
    const reply = args.slice(1).join(' ');
    
    if (!keyword || !reply) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 AUTO REPLY 〕━━⬣
┃ 📝 Usage: ${prefix}autoreply <keyword> <reply>
┃ 💡 Example: ${prefix}autoreply hi Hello there!
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    let replies = {};
    if (fs.existsSync('./autoreply.json')) {
      replies = JSON.parse(fs.readFileSync('./autoreply.json', 'utf8'));
    }
    
    replies[keyword] = reply;
    fs.writeFileSync('./autoreply.json', JSON.stringify(replies, null, 2));
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 AUTO REPLY SET 〕━━⬣
┃ ✅ Keyword: ${keyword}
┃ 💬 Reply: ${reply}
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
