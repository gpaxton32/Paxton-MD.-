export default {
  name: 'ghost',
  description: 'Go invisible',
  category: 'presence',
  async execute(sock, msg, args, prefix) {
    await sock.sendPresenceUpdate('unavailable');
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 GHOST MODE 〕━━⬣
┃ 👻 You are now invisible
┃ 🟢 Type ${prefix}online to reappear
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
