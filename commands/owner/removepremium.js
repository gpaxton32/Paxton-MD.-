export default {
  name: 'removepremium',
  description: 'Remove premium user',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const fs = require('fs');
    const mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid;
    const number = args[0] || (mentioned ? mentioned[0].split('@')[0] : null);
    
    if (!number) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 REMOVE PREMIUM 〕━━⬣
┃ 📝 Usage: ${prefix}removepremium @user
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    const premium = JSON.parse(fs.readFileSync('./database/premium.json', 'utf8'));
    delete premium.users[number];
    delete premium.expiry[number];
    fs.writeFileSync('./database/premium.json', JSON.stringify(premium, null, 2));
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 PREMIUM REMOVED 〕━━⬣
┃ ❌ User @${number} removed
╰━━━━━━━━━━━━━━⬣`,
      mentions: [`${number}@s.whatsapp.net`]
    });
  }
};
