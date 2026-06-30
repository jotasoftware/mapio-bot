require("dotenv").config();

const createBot = require("./bot/createBot");

const bot = createBot();

bot.launch();

console.log("Bot iniciado!");