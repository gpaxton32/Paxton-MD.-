export default {
  name: 'help',
  description: 'Show all commands',
  category: 'general',
  aliases: ['menu'],
  async execute(sock, msg, args, prefix, context) {
    const uptime = process.uptime();
    const hours = Math.floor(uptime / 3600);
    const minutes = Math.floor((uptime % 3600) / 60);
    const seconds = Math.floor(uptime % 60);
    const memory = Math.round(process.memoryUsage().rss / 1024 / 1024);
    const ping = Date.now() - (msg.messageTimestamp * 1000);
    
    let helpText = `╭━━━〔 PAXTON MD 〕━━⬣
┃ Owner  : Paxton
┃ Speed  : ${ping}ms
┃ Prefix : ${prefix}
┃ Cmds   : 120+
┃ Online : ${hours}h ${minutes}m ${seconds}s
┃ Memory : ${memory}MB
┃ Status : 🟢 Active
╰━━━━━━━━━━━━━━⬣

╭━━〔 👑 OWNER 〕━━⬣
┃ ◈ addpremium
┃ ◈ addxp
┃ ◈ autoreact
┃ ◈ block
┃ ◈ botsettings
┃ ◈ broadcast
┃ ◈ clearchat
┃ ◈ delete
┃ ◈ destroy
┃ ◈ dm
┃ ◈ edit
┃ ◈ ghostmode
┃ ◈ lastseen
┃ ◈ mode
┃ ◈ mutechat
┃ ◈ pin
┃ ◈ readreceipts
┃ ◈ removepremium
┃ ◈ resetgroup
┃ ◈ restart
┃ ◈ setbio
┃ ◈ setbotname
┃ ◈ setfooter
┃ ◈ setpp
┃ ◈ setprefix
┃ ◈ shutdown
┃ ◈ unblock
┃ ◈ unmutechat
┃ ◈ unpin
╰━━━━━━━━━━━━━━⬣

╭━━〔 👥 GROUP 〕━━⬣
┃ ◈ add
┃ ◈ antidemote
┃ ◈ antidelete
┃ ◈ antilink
┃ ◈ antilinkoff
┃ ◈ antilinkon
┃ ◈ antispam
┃ ◈ antispamoff
┃ ◈ antispamon
┃ ◈ antiword
┃ ◈ ban
┃ ◈ demote
┃ ◈ groupinfo
┃ ◈ groupstatus
┃ ◈ hidetag
┃ ◈ invite
┃ ◈ kick
┃ ◈ kickall
┃ ◈ lock
┃ ◈ mute
┃ ◈ poll
┃ ◈ promote
┃ ◈ rank
┃ ◈ remove
┃ ◈ setgoodbye
┃ ◈ setwelcome
┃ ◈ tagadmins
┃ ◈ tagall
┃ ◈ tagallplus
┃ ◈ tagcount
┃ ◈ tagonline
┃ ◈ tagrandom
┃ ◈ toprank
┃ ◈ unlock
┃ ◈ unmute
┃ ◈ votekick
┃ ◈ welcomeoff
┃ ◈ welcomeon
┃ ◈ wordtag
╰━━━━━━━━━━━━━━⬣

╭━━〔 🎉 FUN / RIZZ 〕━━⬣
┃ ◈ 8ball
┃ ◈ animequote
┃ ◈ chucknorris
┃ ◈ dare
┃ ◈ dice
┃ ◈ fact
┃ ◈ flip
┃ ◈ joke
┃ ◈ mathquiz
┃ ◈ meme
┃ ◈ ping2
┃ ◈ randomuser
┃ ◈ riddle
┃ ◈ rizz
┃ ◈ rizzbattle
┃ ◈ rizzleaderboard
┃ ◈ rizzrank
┃ ◈ roll
┃ ◈ slot
┃ ◈ truth
┃ ◈ trivia
╰━━━━━━━━━━━━━━⬣

╭━━〔 🛠️ GENERAL 〕━━⬣
┃ ◈ afk
┃ ◈ announce
┃ ◈ botinfo
┃ ◈ calc
┃ ◈ echo
┃ ◈ help
┃ ◈ info
┃ ◈ owner
┃ ◈ ping
┃ ◈ prefix
┃ ◈ quote
┃ ◈ repo
┃ ◈ report
┃ ◈ runtime
┃ ◈ speed
┃ ◈ status
┃ ◈ weather
╰━━━━━━━━━━━━━━⬣

╭━━〔 🔧 TOOLS 〕━━⬣
┃ ◈ base64
┃ ◈ binary
┃ ◈ color
┃ ◈ countdown
┃ ◈ decrypt
┃ ◈ encrypt
┃ ◈ forecast
┃ ◈ forward
┃ ◈ location
┃ ◈ lowercase
┃ ◈ password
┃ ◈ qr
┃ ◈ randomcolor
┃ ◈ randomnumber
┃ ◈ react
┃ ◈ readqr
┃ ◈ shorten
┃ ◈ translate
┃ ◈ uppercase
┃ ◈ viewonce
╰━━━━━━━━━━━━━━⬣

╭━━〔 🎭 PRESENCE 〕━━⬣
┃ ◈ ghost
┃ ◈ online
┃ ◈ recording
┃ ◈ typing
╰━━━━━━━━━━━━━━⬣

╭━━〔 🤖 AUTOMATION 〕━━⬣
┃ ◈ autoreactmsg
┃ ◈ autoreactstatus
┃ ◈ autoread
┃ ◈ autoreply
┃ ◈ autostatus
┃ ◈ autoviewstatus
┃ ◈ autowelcome
┃ ◈ autogoodbye
┃ ◈ autolevel
┃ ◈ autobio
┃ ◈ autodel
╰━━━━━━━━━━━━━━⬣

╭━━〔 🛡️ PROTECTION 〕━━⬣
┃ ◈ antibadword
┃ ◈ antidelete
┃ ◈ antilink
┃ ◈ antispam
┃ ◈ antiword
╰━━━━━━━━━━━━━━⬣

╭━━〔 💎 PREMIUM 〕━━⬣
┃ ◈ bomb
┃ ◈ crashgroup
┃ ◈ spam
╰━━━━━━━━━━━━━━⬣

> PAXTON MD - KING OF BOTS 👑`;
    
    await sock.sendMessage(msg.key.remoteJid, { text: helpText });
  }
};
