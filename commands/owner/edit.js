export default {
  name: 'edit',
  description: 'Edit a message',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
    const newText = args.join(' ');
    
    if (!quoted || !newText) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 EDIT 〕━━⬣
┃ 📝 Reply + new text: ${prefix}edit Hello world
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    const key = {
      remoteJid: msg.key.remoteJid,
      fromMe: true,
      id: msg.message.extendedTextMessage.contextInfo.stanzaId
    };
    
    await sock.sendMessage(msg.key.remoteJid, { text: newText, edit: key });
  }
};
