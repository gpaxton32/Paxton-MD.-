export default {
  name: 'readreceipts',
  description: 'Set read receipts privacy',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const setting = args[0]?.toLowerCase();
    
    if (setting !== 'all' && setting !== 'none') {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 READ RECEIPTS 〕━━⬣
┃ 📝 Options: all, none
┃ 💡 Usage: ${prefix}readreceipts all
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    await sock.updateReadReceiptsPrivacy(setting);
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 READ RECEIPTS 〕━━⬣
┃ ✅ Read receipts set to: ${setting}
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
