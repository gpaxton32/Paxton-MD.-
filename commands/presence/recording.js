export default {
  name: 'recording',
  description: 'Show recording indicator',
  category: 'presence',
  async execute(sock, msg, args, prefix) {
    const jid = msg.key.remoteJid;
    
    await sock.sendPresenceUpdate('recording', jid);
    await new Promise(r => setTimeout(r, 3000));
    await sock.sendPresenceUpdate('paused', jid);
    
    await sock.sendMessage(jid, { 
      text: `╭━━━〔 RECORDING 〕━━⬣
┃ 🎙️ Recording indicator shown
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
