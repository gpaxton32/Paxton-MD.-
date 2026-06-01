export default {
  name: 'pin',
  description: 'Pin chat',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const number = args[0];
    const jid = number?.includes('@') ? number : `${number}@s.whatsapp.net`;
    
    if (!number) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 PIN CHAT 〕━━⬣
┃ 📝 Usage: ${prefix}pin 27791234567
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    await sock.chatModify({ pin: true }, jid);
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 PIN CHAT 〕━━⬣
┃ 📌 Chat pinned
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
