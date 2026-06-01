export default {
  name: 'report',
  description: 'Report an issue',
  category: 'general',
  async execute(sock, msg, args, prefix) {
    const issue = args.join(' ');
    if (!issue) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 REPORT 〕━━⬣
┃ 📝 Usage: ${prefix}report <issue>
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    const owner = '27797352930@s.whatsapp.net';
    await sock.sendMessage(owner, { 
      text: `╭━━━〔 REPORT 〕━━⬣
┃ 👤 User: ${msg.key.participant?.split('@')[0] || msg.key.remoteJid.split('@')[0]}
┃ 💬 Issue: ${issue}
╰━━━━━━━━━━━━━━⬣`
    });
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 REPORT SENT 〕━━⬣
┃ ✅ Thank you for reporting!
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
