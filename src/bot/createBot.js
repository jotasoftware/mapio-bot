const { Telegraf } = require("telegraf");

const startHandler = require("./handlers/start.handler");
const cancelHandler = require("./handlers/cancel.handler");
const textHandler = require("./handlers/text.handler");

const { TELEGRAM_BOT_TOKEN } =
  require("../config/env");

function createBot() {
  const bot = new Telegraf(
    TELEGRAM_BOT_TOKEN
  );

  startHandler(bot);
  cancelHandler(bot);
  textHandler(bot);

  return bot;
}

module.exports = createBot;