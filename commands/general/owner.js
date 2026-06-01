export default {
  name: 'owner',
  description: 'Bot owner contact',
  category: 'general',
  async execute(sock, msg, args, prefix) {
    const vcard = `BEGIN:VCARD
VERSION:3.0
FN:Paxton 👑
TEL:+27797352930
ORG:PAXTON MD
TITLE:Bot Developer
URL:https://github.com/gpaxton32/PAXTON-MD-
NOTE:PAXTON MD - King of Bots 👑
END:VCARD`;
    
    await sock.sendMessage(msg.key.remoteJid, { 
      contacts: { displayName: 'Paxton 👑', contacts: [{ vcard }] }
    });
  }
};
