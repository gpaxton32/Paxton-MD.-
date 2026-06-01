export default {
  name: 'unblock',
  description: 'Unblock a user',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const number = args[0];
    const jid = number?.includes('@') ? number : `${number}@s.whatsapp.net`;
    
    if (!number) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 UNBLOCK 〕━━⬣
┃ 📝 Usage: ${prefix}unblock 27791234567
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    await sock.updateBlockStatus(jid, 'unblock');
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 UNBLOCKED 〕━━⬣
┃ ✅ User ${number} unblocked
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
