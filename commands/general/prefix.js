export default {
  name: 'prefix',
  description: 'Show current prefix',
  category: 'general',
  async execute(sock, msg, args, prefix, context) {
    const isPrefixlessMode = context.isPrefixless || false;
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 CURRENT PREFIX 〕━━⬣
┃ 🔰 Prefix: ${prefix}
┃ 📝 Mode: ${isPrefixlessMode ? 'Prefixless' : 'Normal'}
┃ 💡 Usage: ${prefix}help for commands
╰━━━━━━━━━━━━━━⬣
      
> PAXTON MD - KING OF BOTS 👑`
    });
  }
};
