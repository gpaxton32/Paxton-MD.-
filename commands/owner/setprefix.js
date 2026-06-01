export default {
  name: 'setprefix',
  description: 'Change bot prefix',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix, context) {
    const newPrefix = args[0];
    if (!newPrefix) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 SETPREFIX 〕━━⬣
┃ Usage: ${prefix}setprefix .
┃ Current: ${prefix}
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    context.updatePrefix(newPrefix);
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 SETPREFIX 〕━━⬣
┃ Prefix changed to: ${newPrefix}
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
