export default {
  name: 'react',
  description: 'React to a message',
  category: 'tools',
  async execute(sock, msg, args, prefix) {
    const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
    const emoji = args[0] || '👑';
    
    if (!quoted) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 REACT 〕━━⬣
┃ 📝 Reply to a message: ${prefix}react 👑
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    const messageKey = {
      remoteJid: msg.key.remoteJid,
      fromMe: quoted.key?.fromMe || false,
      id: msg.message.extendedTextMessage.contextInfo.stanzaId,
      participant: quoted.key?.participant
    };
    
    await sock.sendMessage(msg.key.remoteJid, {
      react: { text: emoji, key: messageKey }
    });
  }
};
