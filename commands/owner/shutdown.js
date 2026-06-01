export default {
  name: 'shutdown',
  description: 'Shutdown the bot',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 SHUTDOWN 〕━━⬣
┃ 🛑 Bot shutting down...
╰━━━━━━━━━━━━━━⬣`
    });
    process.exit(0);
  }
};
