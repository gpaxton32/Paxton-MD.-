export default {
  name: 'restart',
  description: 'Restart the bot',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 RESTART 〕━━⬣
┃ 🔄 Restarting bot...
╰━━━━━━━━━━━━━━⬣`
    });
    process.exit(0);
  }
};
