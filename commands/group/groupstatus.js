export default {
  name: 'groupstatus',
  description: 'Post status to group',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const text = args.join(' ');
    const groupId = msg.key.remoteJid;
    
    if (!groupId.includes('@g.us')) {
      return sock.sendMessage(groupId, { text: '❌ This is not a group' });
    }
    
    if (!text) {
      return sock.sendMessage(groupId, { 
        text: `╭━━━〔 GROUP STATUS 〕━━⬣
┃ 📝 Usage: ${prefix}groupstatus <message>
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    await sock.sendMessage(groupId, {
      groupStatusMessage: {
        text: text,
        backgroundColor: '#1e1e2e',
        font: 1
      }
    });
    
    await sock.sendMessage(groupId, { 
      text: `╭━━━〔 STATUS POSTED 〕━━⬣
┃ ✅ Status posted to group
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
