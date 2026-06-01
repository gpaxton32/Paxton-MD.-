export default {
  name: 'block',
  description: 'Block a user',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const number = args[0];
    const jid = number?.includes('@') ? number : `${number}@s.whatsapp.net`;
    
    if (!number) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 BLOCK 〕━━⬣
┃ 📝 Usage: ${prefix}block 27791234567
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    await sock.updateBlockStatus(jid, 'block');
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 BLOCKED 〕━━⬣
┃ 🚫 User ${number} blocked
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
