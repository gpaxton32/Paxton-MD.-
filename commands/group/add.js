export default {
  name: 'add',
  description: 'Add member to group',
  category: 'group',
  async execute(sock, msg, args, prefix) {
    const groupId = msg.key.remoteJid;
    if (!groupId.includes('@g.us')) return sock.sendMessage(groupId, { text: '❌ Group only' });
    
    const number = args[0];
    if (!number) return sock.sendMessage(groupId, { text: `Usage: ${prefix}add 27791234567` });
    
    const jid = number.includes('@') ? number : `${number}@s.whatsapp.net`;
    await sock.groupParticipantsUpdate(groupId, [jid], 'add');
    await sock.sendMessage(groupId, { text: `✅ Added @${number}`, mentions: [jid] });
  }
};
