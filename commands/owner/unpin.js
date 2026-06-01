export default {
  name: 'unpin',
  description: 'Unpin chat',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const number = args[0];
    const jid = number?.includes('@') ? number : `${number}@s.whatsapp.net`;
    
    if (!number) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 UNPIN CHAT 〕━━⬣
┃ 📝 Usage: ${prefix}unpin 27791234567
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    await sock.chatModify({ pin: false }, jid);
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 UNPIN CHAT 〕━━⬣
┃ 📌 Chat unpinned
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
