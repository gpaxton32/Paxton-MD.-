export default {
  name: 'riddle',
  description: 'Get a riddle',
  category: 'fun',
  async execute(sock, msg, args, prefix) {
    const riddles = [
      { q: "What has keys but no locks?", a: "A piano" },
      { q: "What gets wetter as it dries?", a: "A towel" }
    ];
    const random = riddles[Math.floor(Math.random() * riddles.length)];
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 RIDDLE 〕━━⬣
┃ ❓ ${random.q}
┃ 💡 Answer: ${random.a}
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
