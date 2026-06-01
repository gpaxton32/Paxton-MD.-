export default {
  name: 'password',
  description: 'Generate strong password',
  category: 'tools',
  async execute(sock, msg, args, prefix) {
    const length = parseInt(args[0]) || 12;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
    let password = '';
    for (let i = 0; i < length; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 PASSWORD 〕━━⬣
┃ 🔑 Generated: ${password}
┃ 📏 Length: ${length}
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
