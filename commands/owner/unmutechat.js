export default {
  name: 'unmutechat',
  description: 'Unmute chat',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const number = args[0];
    const jid = number?.includes('@') ? number : `${number}@s.whatsapp.net`;
    
    if (!number) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 UNMUTE CHAT 〕━━⬣
┃ 📝 Usage: ${prefix}unmutechat 27791234567
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    await sock.chatModify({ mute: null }, jid);
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 UNMUTE CHAT 〕━━⬣
┃ 🔊 Chat unmuted
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
