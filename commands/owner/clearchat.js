export default {
  name: 'clearchat',
  description: 'Clear chat messages',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const jid = args[0]?.includes('@') ? args[0] : `${args[0]}@s.whatsapp.net`;
    if (!jid) return;
    
    await sock.chatModify({ delete: true }, jid);
    await sock.sendMessage(msg.key.remoteJid, { text: `✅ Chat cleared` });
  }
};
