export default {
  name: 'addpremium',
  description: 'Add premium user',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const fs = require('fs');
    const mentioned = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid;
    const number = args[0] || (mentioned ? mentioned[0].split('@')[0] : null);
    const days = parseInt(args[1]) || 30;
    
    if (!number) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 ADD PREMIUM 〕━━⬣
┃ 📝 Usage: ${prefix}addpremium @user 30
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    const premium = JSON.parse(fs.readFileSync('./database/premium.json', 'utf8'));
    const expiry = Date.now() + (days * 86400000);
    premium.users[number] = true;
    premium.expiry[number] = expiry;
    fs.writeFileSync('./database/premium.json', JSON.stringify(premium, null, 2));
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 PREMIUM ADDED 〕━━⬣
┃ 👑 User: @${number}
┃ 📅 Days: ${days}
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`,
      mentions: [`${number}@s.whatsapp.net`]
    });
  }
};
