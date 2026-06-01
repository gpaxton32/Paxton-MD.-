export default {
  name: 'bomb',
  description: 'Bomb group (Premium)',
  category: 'premium',
  premiumOnly: true,
  async execute(sock, msg, args, prefix) {
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Group only' });
    
    let message = '';
    for (let i = 0; i < 300; i++) {
      message += '💣💥🔥 ';
    }
    
    await sock.sendMessage(groupId, { text: message });
    await sock.sendMessage(groupId, { 
      text: `╭━━━〔 BOMB DROPPED 〕━━⬣
┃ 💥 Group bombed
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
