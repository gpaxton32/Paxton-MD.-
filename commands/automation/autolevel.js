export default {
  name: 'autolevel',
  description: 'Auto leveling system',
  category: 'automation',
  async execute(sock, msg, args, prefix) {
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 AUTO LEVELING 〕━━⬣
┃ 📊 Leveling system active
┃ ⭐ Gain XP by chatting
┃ 👑 Reach level 100 for rewards
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
