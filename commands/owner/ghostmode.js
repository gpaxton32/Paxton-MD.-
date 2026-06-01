export default {
  name: 'ghostmode',
  description: 'Enable/Disable ghost mode',
  category: 'owner',
  ownerOnly: true,
  async execute(sock, msg, args, prefix) {
    const status = args[0]?.toLowerCase();
    
    if (status === 'on') {
      await sock.updatePresence('unavailable');
      global.ghostMode = true;
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 GHOST MODE 〕━━⬣
┃ 👻 Ghost mode ACTIVATED
┃ 🔮 You now appear offline
╰━━━━━━━━━━━━━━⬣`
      });
    } else if (status === 'off') {
      await sock.updatePresence('available');
      global.ghostMode = false;
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 GHOST MODE 〕━━⬣
┃ 👻 Ghost mode DEACTIVATED
┃ 🟢 You now appear online
╰━━━━━━━━━━━━━━⬣`
      });
    } else {
      await sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 GHOST MODE 〕━━⬣
┃ 📊 Status: ${global.ghostMode ? '🟢 ON' : '🔴 OFF'}
┃ 💡 Usage: ${prefix}ghostmode on/off
╰━━━━━━━━━━━━━━⬣`
      });
    }
  }
};
