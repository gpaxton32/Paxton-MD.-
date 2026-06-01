export default {
  name: 'base64',
  description: 'Encode/Decode base64',
  category: 'tools',
  async execute(sock, msg, args, prefix) {
    const action = args[0];
    const text = args.slice(1).join(' ');
    
    if (!action || !text) {
      return sock.sendMessage(msg.key.remoteJid, { 
        text: `╭━━━〔 BASE64 〕━━⬣
┃ 📝 Usage: ${prefix}base64 encode Hello
┃ 📝 Usage: ${prefix}base64 decode SGVsbG8=
╰━━━━━━━━━━━━━━⬣`
      });
    }
    
    let result;
    if (action === 'encode') result = Buffer.from(text).toString('base64');
    else if (action === 'decode') result = Buffer.from(text, 'base64').toString('utf8');
    else return;
    
    await sock.sendMessage(msg.key.remoteJid, { 
      text: `╭━━━〔 BASE64 〕━━⬣
┃ ${action === 'encode' ? '🔐 Encoded' : '🔓 Decoded'}: ${result}
╰━━━━━━━━━━━━━━⬣`
    });
  }
};
