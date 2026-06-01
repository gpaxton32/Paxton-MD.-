export default {
  name: 'setpp',
  description: 'Set bot profile picture',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
    const image = quoted?.imageMessage || msg.message?.imageMessage;
    
    if (!image) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 SET PROFILE PICTURE 〕━━⬣
┃ 🖼️ Reply to an image with ${prefix}setpp
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
      });
    }
    
    const buffer = await sock.downloadMediaMessage(quoted || msg);
    await sock.updateProfilePicture(sock.user.id, buffer);
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 SET PROFILE PICTURE 〕━━⬣
┃ ✅ Profile picture updated!
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
