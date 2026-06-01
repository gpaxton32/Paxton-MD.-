export default {
  name: 'autodel',
  description: 'Auto delete messages after time',
  category: 'automation',
  async execute(sock, msg, args, prefix) {
    const seconds = parseInt(args[0]) || 30;
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 AUTO DELETE 〕━━⬣
┃ ✅ Auto delete ENABLED
┃ ⏰ Deletes after ${seconds} seconds
╰━━━━━━━━━━━━━━⬣`
    });
    
    setTimeout(async () => {
      await sock.sendMessage(msg.key.remoteJid, { delete: msg.key });
    }, seconds * 1000);
  }
};
