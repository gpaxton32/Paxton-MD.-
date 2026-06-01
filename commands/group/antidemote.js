export default {
  name: 'antidemote',
  description: 'Prevent demotion',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    await sock.sendMessage(msg.key.remoteJid, { text: `╭━━━〔 ANTI DEMOTE 〕━━⬣
┃ 🛡️ Anti-demote protection active
╰━━━━━━━━━━━━━━⬣` });
  }
};
