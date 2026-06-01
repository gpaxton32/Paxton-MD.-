export default {
  name: 'echo',
  description: 'Repeat your message',
  category: 'general',
  async execute(sock, msg, args, prefix) {
    const text = args.join(' ');
    if (!text) return;
    await sock.sendMessage(msg.key.remoteJid, { text: text });
  }
};
