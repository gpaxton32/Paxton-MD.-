export default {
  name: 'randomuser',
  description: 'Generate random user',
  category: 'fun',
  async execute(sock, msg, args, prefix) {
    const names = ['Alpha', 'Beta', 'Gamma', 'Delta', 'Omega', 'Sigma'];
    const randomName = names[Math.floor(Math.random() * names.length)];
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 RANDOM USER 〕━━⬣
┃ 👤 Name: ${randomName}
┃ 🆔 ID: ${Math.floor(Math.random() * 10000)}
┃ ⭐ Level: ${Math.floor(Math.random() * 100)}
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
