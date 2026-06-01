export default {
  name: 'online',
  description: 'Set online status',
  category: 'presence',
  async execute(sock, msg, args, prefix) {
    const jid = msg.key.remoteJid;
    
    await sock.sendPresenceUpdate('available', jid);
    await sock.sendMessage(jid, { 
      text: `╭━━━〔 ONLINE 〕━━⬣
┃ 🟢 Status set to ONLINE
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
