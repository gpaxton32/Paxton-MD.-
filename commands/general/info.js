export default {
  name: 'info',
  description: 'Bot information',
  category: 'general',
  async execute(sock, msg, args, prefix) {
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 BOT INFO 〕━━⬣
┃ Name     : PAXTON MD
┃ Version  : 2.0.0
┃ Creator  : Paxton
┃ Language : JavaScript
┃ Library  : Baileys
┃ Platform : WhatsApp
╰━━━━━━━━━━━━━━⬣
      
> Every command uses this style`
    });
  }
};
