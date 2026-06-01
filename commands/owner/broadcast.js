export default {
  name: 'broadcast',
  description: 'Send message to all groups',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const message = args.join(' ');
    if (!message) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 BROADCAST 〕━━⬣
┃ Usage: ${prefix}broadcast <message>
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    const groups = await sock.groupFetchAllParticipating();
    let sent = 0;
    
    for (const [id] of Object.entries(groups)) {
      try {
        await sock.sendMessage(id, { 
          text: `╭━━━〔 BROADCAST 〕━━⬣
┃ 📢 ${message}
╰━━━━━━━━━━━━━━⬣`
        });
        sent++;
        await new Promise(r => setTimeout(r, 1000));
      } catch(e) {}
    }
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 BROADCAST 〕━━⬣
┃ ✅ Sent to ${sent} groups
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
