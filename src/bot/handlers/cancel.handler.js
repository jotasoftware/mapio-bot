const { get, set, clear } = require("../../state/user.state");

module.exports = (bot) => {
  bot.command("cancel", (ctx) => {
    const userId = ctx.from.id;

    const state = get(userId);

    if (!state) {
      return ctx.reply("Nada para cancelar.");
    }

    clear(userId);

    return ctx.reply("Imagens canceladas com sucesso.");
  });
};