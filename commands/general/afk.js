export default {
  name: 'afk',
  description: 'Set AFK status',
  category: 'general',
  async execute(sock, msg, args, prefix) {
    const reason = args.join(' ') || 'AFK';
    global.afk = { user: msg.key.participant || msg.key.remoteJid, reason: reason, time: Date.now() };
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 AFK 〕━━⬣
┃ 🚶 User is now AFK
┃ 💭 Reason: ${reason}
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
