export default {
  name: 'calc',
  description: 'Advanced calculator',
  category: 'general',
  async execute(sock, msg, args, prefix) {
    const expr = args.join(' ');
    if (!expr) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 CALCULATOR 〕━━⬣
┃ 🧮 Usage: ${prefix}calc 2+2
┃ 📊 Supports: + - * / ^ sqrt
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    try {
      let result = eval(expr);
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 CALCULATOR 〕━━⬣
┃ 📝 ${expr}
┃ 🟰 ${result}
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
      });
    } catch {
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 ERROR 〕━━⬣
┃ ❌ Invalid expression
╰━━━━━━━━━━━━━━⬣`
      });
    }
  }
};
