export default {
  name: 'setwelcome',
  description: 'Set welcome message for group',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Group only' });
    
    const message = args.join(' ');
    if (!message) {
      return sock.sendMessage(groupId, { 
        text: `╭━━━〔 SET WELCOME 〕━━⬣
┃ 📝 Usage: ${prefix}setwelcome <message>
┃ 📌 Variables: @user, @group
┃ 💡 Example: Welcome @user to @group!
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    const fs = require('fs');
    const welcomes = JSON.parse(fs.readFileSync('./welcomes.json', 'utf-8') || '{}');
    welcomes[groupId] = message;
    fs.writeFileSync('./welcomes.json', JSON.stringify(welcomes, null, 2));
    
    await sock.sendMessage(groupId, { 
      text: `╭━━━〔 SET WELCOME 〕━━⬣
┃ ✅ Welcome message saved!
┃ 📝 ${message.substring(0, 50)}...
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
