export default {
  name: 'chucknorris',
  description: 'Chuck Norris joke',
  category: 'fun',
  async execute(sock, msg, args, prefix) {
    const jokes = [
      'Chuck Norris counts to infinity. Twice.',
      'Chuck Norris can divide by zero.',
      'Chuck Norris once ate an entire cake before it was made.'
    ];
    await sock.sendMessage(msg.key.remoteJid, { text: jokes[Math.floor(Math.random() * jokes.length)] });
  }
};
