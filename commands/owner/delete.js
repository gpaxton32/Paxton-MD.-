export default {
  name: 'delete',
  description: 'Delete a message',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
    
    if (!quoted) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 DELETE 〕━━⬣
┃ 📝 Reply to a message to delete it
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    const key = {
      remoteJid: msg.key.remoteJid,
      fromMe: true,
      id: msg.message.extendedTextMessage.contextInfo.stanzaId,
      participant: quoted.key?.participant
    };
    
    await sock.sendMessage(msg.key.remoteJid, { delete: key });
  }
};
