export default {
  name: 'antilink',
  description: 'Block links in group',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const fs = require('fs');
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Group only' });
    
    const status = args[0]?.toLowerCase();
    const antilink = JSON.parse(fs.readFileSync('./database/antilink.json', 'utf8'));
    
    if (status === 'on') {
      antilink.groups[groupId] = true;
      fs.writeFileSync('./database/antilink.json', JSON.stringify(antilink, null, 2));
      await sock.sendMessage(groupId, { 
        text: `╭━━━〔 ANTI LINK 〕━━⬣
┃ 🔗 Link protection ACTIVATED
┃ ⚠️ Links will be deleted
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
      });
    } else if (status === 'off') {
      delete antilink.groups[groupId];
      fs.writeFileSync('./database/antilink.json', JSON.stringify(antilink, null, 2));
      await sock.sendMessage(groupId, { 
        text: `╭━━━〔 ANTI LINK 〕━━⬣
┃ 🔗 Link protection DEACTIVATED
╰━━━━━━━━━━━━━━⬣`
      });
    } else {
      await sock.sendMessage(groupId, { 
        text: `╭━━━〔 ANTI LINK 〕━━⬣
┃ 📊 Status: ${antilink.groups[groupId] ? '🟢 ON' : '🔴 OFF'}
┃ 💡 Usage: ${prefix}antilink on/off
╰━━━━━━━━━━━━━━⬣`
      });
    }
  }
};
