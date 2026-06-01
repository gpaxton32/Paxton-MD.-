export default {
  name: 'typing',
  description: 'Show typing indicator',
  category: 'presence',
  async execute(sock, msg, args, prefix) {
    const jid = msg.key.remoteJid;
    
    await sock.sendPresenceUpdate('composing', jid);
    await new Promise(r => setTimeout(r, 3000));
    await sock.sendPresenceUpdate('paused', jid);
    
    await sock.sendMessage(jid, { 
      text: `╭━━━〔 TYPING 〕━━⬣
┃ ⌨️ Typing indicator shown
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
