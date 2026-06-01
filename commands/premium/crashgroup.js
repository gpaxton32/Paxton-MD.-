export default {
  name: 'crashgroup',
  description: 'Crash group (Premium)',
  category: 'premium',
  premiumOnly: true,
  async execute(sock, msg, args, prefix) {
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Group only' });
    
    const count = parseInt(args[0]) || 30;
    
    await sock.sendMessage(groupId, { 
      text: `╭━━━〔 CRASH MODE 〕━━⬣
┃ 💀 Crashing with ${count} messages...
╰━━━━━━━━━━━━━━⬣`
    });
    
    for (let i = 0; i < count; i++) {
      await sock.sendMessage(groupId, { text: '💀'.repeat(50) });
      await new Promise(r => setTimeout(r, 200));
    }
  }
};
