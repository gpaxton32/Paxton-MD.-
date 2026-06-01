export default {
  name: 'botinfo',
  description: 'Detailed bot info',
  category: 'general',
  async execute(sock, msg, args, prefix) {
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 BOT INFO 〕━━⬣
┃ 🤖 Name: PAXTON MD
┃ 📦 Version: 2.0.0
┃ 👑 Owner: Paxton
┃ 📊 Commands: 100+
┃ ⚡ Status: Online
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
