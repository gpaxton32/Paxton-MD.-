export default {
  name: 'color',
  description: 'Generate random color',
  category: 'tools',
  async execute(sock, msg, args, prefix) {
    const hex = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 COLOR 〕━━⬣
┃ 🎨 Hex: ${hex}
┃ 💡 RGB: ${parseInt(hex.slice(1,3), 16)}, ${parseInt(hex.slice(3,5), 16)}, ${parseInt(hex.slice(5,7), 16)}
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
