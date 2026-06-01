export default {
  name: 'antiword',
  description: 'Block bad words in group',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const fs = require('fs');
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Group only' });
    
    const action = args[0]?.toLowerCase();
    const word = args[1];
    const antiword = JSON.parse(fs.readFileSync('./database/antiword.json', 'utf8'));
    
    if (action === 'add' && word) {
      if (!antiword.words.includes(word.toLowerCase())) {
        antiword.words.push(word.toLowerCase());
        fs.writeFileSync('./database/antiword.json', JSON.stringify(antiword, null, 2));
        await sock.sendMessage(groupId, { 
          text: `╭━━━〔 ANTI WORD 〕━━⬣
┃ 🚫 Added: ${word}
╰━━━━━━━━━━━━━━⬣`
        });
      }
    } else if (action === 'remove' && word) {
      const index = antiword.words.indexOf(word.toLowerCase());
      if (index > -1) {
        antiword.words.splice(index, 1);
        fs.writeFileSync('./database/antiword.json', JSON.stringify(antiword, null, 2));
        await sock.sendMessage(groupId, { 
          text: `╭━━━〔 ANTI WORD 〕━━⬣
┃ ✅ Removed: ${word}
╰━━━━━━━━━━━━━━⬣`
        });
      }
    } else if (action === 'list') {
      const wordList = antiword.words.join('\n┃ ◈ ');
      await sock.sendMessage(groupId, { 
        text: `╭━━━〔 BAD WORDS 〕━━⬣
┃ ◈ ${wordList}
╰━━━━━━━━━━━━━━⬣`
      });
    } else {
      await sock.sendMessage(groupId, { 
        text: `╭━━━〔 ANTI WORD 〕━━⬣
┃ 📝 Usage:
┃ ${prefix}antiword add <word>
┃ ${prefix}antiword remove <word>
┃ ${prefix}antiword list
╰━━━━━━━━━━━━━━⬣`
      });
    }
  }
};
