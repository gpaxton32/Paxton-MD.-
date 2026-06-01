export default {
  name: 'mutechat',
  description: 'Mute chat',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const number = args[0];
    const hours = parseInt(args[1]) || 8;
    const jid = number?.includes('@') ? number : `${number}@s.whatsapp.net`;
    
    if (!number) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 MUTE CHAT 〕━━⬣
┃ 📝 Usage: ${prefix}mutechat 27791234567 8
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    await sock.chatModify({ mute: hours * 60 * 60 * 1000 }, jid);
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 MUTE CHAT 〕━━⬣
┃ 🔇 Chat muted for ${hours} hours
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
