export default {
  name: 'wordtag',
  description: 'Tag users containing keyword',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const groupId = msg.key.remoteJid;
    const keyword = args[0]?.toLowerCase();
    
    if (!groupId.includes('@g.us') || !keyword) {
      return sock.sendMessage(groupId, { 
        text: `╭━━━〔 WORD TAG 〕━━⬣
┃ 📝 Usage: ${prefix}wordtag admin
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    const metadata = await sock.groupMetadata(groupId);
    const matched = metadata.participants.filter(p => 
      p.id.split('@')[0].includes(keyword) || 
      p.notify?.toLowerCase().includes(keyword)
    );
    
    if (matched.length === 0) {
      return sock.sendMessage(groupId, { text: `❌ No users found with "${keyword}"` });
    }
    
    const text = `╭━━━〔 WORD TAG 〕━━⬣\n┃ 🔍 Users with "${keyword}":\n╰━━━━━━━━━━━━━━⬣\n\n`;
    const mentions = matched.map(p => p.id);
    
    await sock.sendMessage(groupId, { 
      text: text,
      mentions: mentions
    });
  }
};
