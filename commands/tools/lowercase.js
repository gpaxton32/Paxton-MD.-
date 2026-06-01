export default {
  name: 'lowercase',
  description: 'Convert to lowercase',
  category: 'tools',
  async execute(sock, msg, args, prefix) {
    const text = args.join(' ');
    if (!text) return;
    await sock.sendMessage(msg.key.remoteJid, { text: text.toLowerCase() });
  }
};
