const { get, set } = require("../../state/user.state");
const carService = require("../../services/api.service");

module.exports = (bot) => {
  bot.on("text", async (ctx) => {
    const userId = ctx.from.id;
    const text = ctx.message.text.trim();

    let state = get(userId);

    if (!state) {
      state = {
        car: null,
        stage: "idle",
      };
    }

    set(userId, state);

    // 🔥 1. ainda não tem CAR
    if (!state.car) {
      const normalizeCar = (car) =>
      car.replace(/[^A-Za-z0-9-]/g, "").toUpperCase();
      const carRegex = /^[A-Z]{2}-\d{7}-[A-Z0-9]{32}$/;

      const normalizedCar = normalizeCar(text);

      if (!carRegex.test(normalizedCar)) {
        return ctx.reply("Envie um número de CAR válido.");
      }

      state.car = text;
      state.stage = "ready";
      set(userId, state);
      console.log(state.car)
    }

    // 🔥 2. já tem CAR → chama service direto
    if (state.stage === "ready") {
      try {
        await ctx.reply("CAR recebido. Processando...");
    
        const result = await carService.processCar(state.car);
    
        // 🔥 garante que sempre vira Buffer
        const buffer = Buffer.isBuffer(result)
          ? result
          : Buffer.from(result, "utf-8");
    
        await ctx.replyWithDocument({
          source: buffer,
          filename: `CAR_${state.car}.kml`,
        });
    
        // 🔥 só limpa depois de sucesso
        set(userId, null);
    
      } catch (err) {
        console.error("CAR PROCESS ERROR:", err);
        await ctx.reply(
          "Erro ao processar o CAR. Tente novamente ou contate o JP."
        );
      }
    }
  });
};