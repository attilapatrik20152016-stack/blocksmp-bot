const mineflayer = require('mineflayer')

const bot = mineflayer.createBot({
  host: 'blocksmp.xyz',
  username: 'A_BOT_FELHASZNALONEVE',
  auth: 'offline',
  version: false
})

bot.once('spawn', () => {
  console.log('A bot csatlakozott!')
  bot.chat('/login JELSZO')
})

bot.on('end', () => {
  console.log('A bot lecsatlakozott')
})

bot.on('error', console.log)
