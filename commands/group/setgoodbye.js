export default {
  name: 'setgoodbye',
  description: 'Set goodbye message for group',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Group only' });
    
    const message = args.join(' ');
    if (!message) {
      return sock.sendMessage(groupId, { 
        text: `╭━━━〔 SET GOODBYE 〕━━⬣
┃ 📝 Usage: ${prefix}setgoodbye <message>
┃ 📌 Variables: @user, @group
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    const fs = require('fs');
    const goodbyes = JSON.parse(fs.readFileSync('./goodbyes.json', 'utf-8') || '{}');
    goodbyes[groupId] = message;
    fs.writeFileSync('./goodbyes.json', JSON.stringify(goodbyes, null, 2));
    
    await sock.sendMessage(groupId, { 
      text: `╭━━━〔 SET GOODBYE 〕━━⬣
┃ ✅ Goodbye message saved!
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
