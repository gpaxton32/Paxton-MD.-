export default {
  name: 'poll',
  description: 'Create a poll',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const text = args.join(' ');
    const parts = text.split('|');
    const question = parts[0];
    const options = parts.slice(1);
    
    if (!question || options.length < 2) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 POLL 〕━━⬣
┃ 📝 Usage: ${prefix}poll Question|Option1|Option2|Option3
┃ 💡 Example: ${prefix}poll Favorite color?|Red|Blue|Green
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    await sock.sendMessage(msg.key.remoteJid, {
      poll: {
        name: question,
        values: options,
        selectableCount: 1
      }
    });
  }
};
