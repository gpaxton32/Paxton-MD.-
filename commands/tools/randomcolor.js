export default {
  name: 'randomcolor',
  description: 'Random color hex',
  category: 'tools',
  async execute(sock, msg, args, prefix) {
    const color = '#' + Math.floor(Math.random() * 16777215).toString(16);
    await sock.sendMessage(msg.key.remoteJid, { text: `🎨 ${color}` });
  }
};
