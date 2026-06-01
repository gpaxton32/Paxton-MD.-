export default {
  name: 'setbio',
  description: 'Set bot about/bio',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const bio = args.join(' ');
    if (!bio) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 SET BIO 〕━━⬣
┃ 📝 Usage: ${prefix}setbio <text>
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    await sock.updateProfileStatus(bio);
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 SET BIO 〕━━⬣
┃ ✅ Bio updated to:
┃ 💭 ${bio}
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
