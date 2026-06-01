export default {
  name: 'repo',
  description: 'Bot repository',
  category: 'general',
  async execute(sock, msg, args, prefix) {
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 REPOSITORY 〕━━⬣
┃ 📦 PAXTON-MD
┃ 🔗 https://github.com/gpaxton32/PAXTON-MD-
┃ ⭐ Star this repo if you like it
┃ 🍴 Fork to make it yours
┃ 🐛 Report issues on GitHub
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
