export default {
  name: 'calc',
  description: 'Calculate math',
  category: 'tools',
  async execute(sock, msg, args, prefix) {
    const expr = args.join(' ');
    if (!expr) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 CALC 〕━━⬣
┃ Usage: ${prefix}calc 2+2
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    try {
      const result = eval(expr);
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 CALC 〕━━⬣
┃ 📊 ${expr} = ${result}
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
      });
    } catch {
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 ERROR 〕━━⬣
┃ Invalid expression
╰━━━━━━━━━━━━━━⬣`
      });
    }
  }
};
