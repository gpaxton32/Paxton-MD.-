export default {
  name: 'lastseen',
  description: 'Set last seen privacy',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const setting = args[0]?.toLowerCase();
    const options = ['all', 'contacts', 'contact_blacklist', 'none'];
    
    if (!options.includes(setting)) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 LAST SEEN 〕━━⬣
┃ 📝 Options: all, contacts, none
┃ 💡 Usage: ${prefix}lastseen contacts
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    await sock.updateLastSeenPrivacy(setting);
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 LAST SEEN 〕━━⬣
┃ ✅ Last seen set to: ${setting}
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
