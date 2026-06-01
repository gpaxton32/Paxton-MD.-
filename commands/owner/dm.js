export default {
  name: 'dm',
  description: 'Send direct message to user',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const number = args[0];
    const message = args.slice(1).join(' ');
    
    if (!number || !message) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 DIRECT MESSAGE 〕━━⬣
┃ 📝 Usage: ${prefix}dm <number> <message>
┃ 📌 Example: ${prefix}dm 27791234567 Hello
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
      });
    }
    
    const jid = number.includes('@') ? number : `${number}@s.whatsapp.net`;
    
    try {
      await sock.sendMessage(jid, { 
        text: `╭━━━〔 DIRECT MESSAGE 〕━━⬣
┃ 📨 ${message}
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
      });
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 DM SENT 〕━━⬣
┃ ✅ Message sent to ${number}
╰━━━━━━━━━━━━━━⬣`
      });
    } catch {
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 ERROR 〕━━⬣
┃ ❌ Failed to send message
╰━━━━━━━━━━━━━━⬣`
      });
    }
  }
};
