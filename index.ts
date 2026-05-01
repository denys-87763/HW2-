import { Bot } from "grammy";

const token = process.env.BOT_TOKEN;

if (!token) {
  throw new Error("BOT_TOKEN не знайдено. Додай токен у файл .env");
}

const bot = new Bot(token);

bot.command("start", async (ctx) => {
  await ctx.reply(
    "Вітаю! Я твій навчальний Telegram-бот 🤖\n\n" +
    "Я можу відповідати на команди, підказувати інформацію та реагувати на звичайні повідомлення.\n" +
    "Щоб побачити мої можливості, введи команду /help."
  );
});

bot.command("help", async (ctx) => {
  await ctx.reply(
    "Доступні команди:\n\n" +
    "/start — почати роботу з ботом\n" +
    "/help — переглянути список команд\n" +
    "/info — коротка інформація про проєкт\n\n" +
    "Також я можу відповідати на прості питання."
  );
});

bot.command("info", async (ctx) => {
  await ctx.reply(
    "Цей бот створений як практичне завдання з програмування.\n\n" +
    "Основна мета — навчитися створювати Telegram-бота, працювати з командами та обробляти повідомлення користувача."
  );
});

bot.on("message:text", async (ctx) => {
  const text = ctx.message.text.toLowerCase();

  const answers: Record<string, string> = {
    "привіт": "Привіт! Радий тебе бачити 👋",
    "hello": "Hello! Nice to see you 👋",
    "як справи": "У мене все добре, дякую! А в тебе?",
    "що ти вмієш": "Я можу відповідати на команди, реагувати на повідомлення та допомагати з простими питаннями.",с
  };

  if (answers[text]) {
    await ctx.reply(answers[text]);
    return;
  }

  await ctx.reply(`Твоє повідомлення отримано: ${ctx.message.text}`);
});

bot.start();

console.log("Telegram-бот успішно запущений...");