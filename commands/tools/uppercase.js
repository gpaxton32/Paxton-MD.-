export default {
  name: 'uppercase',
  description: 'Convert to uppercase',
  category: 'tools',
  async execute(sock, msg, args, prefix) {
    const text = args.join(' ');
    if (!text) return;
    await sock.sendMessage(msg.key.remoteJid, { text: text.toUpperCase() });
  }
};
