export default {
  name: 'forward',
  description: 'Forward a message',
  category: 'tools',
  async execute(sock, msg, args, prefix) {
    const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
    const to = args[0];
    
    if (!quoted || !to) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 FORWARD 〕━━⬣
┃ 📝 Reply + target: ${prefix}forward 27791234567
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    const jid = to.includes('@') ? to : `${to}@s.whatsapp.net`;
    const text = quoted.conversation || quoted.extendedTextMessage?.text || '';
    
    if (text) {
      await sock.sendMessage(jid, { text: text });
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 FORWARDED 〕━━⬣
┃ ✅ Message forwarded to ${to}
╰━━━━━━━━━━━━━━⬣`
      });
    }
  }
};
