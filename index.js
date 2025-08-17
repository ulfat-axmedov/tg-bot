//// tg link -> @onlineMarketUlfat_Bot

import { Telegraf, Markup } from "telegraf";
import { message } from "telegraf/filters";


const bot = new Telegraf("8336943305:AAHDsW4e_U_mpzpY2IY_-zjNpu7Tr2XWL24");


let users = new Set();
let carts = {};  
let languages = {};

bot.start((ctx) => {
  users.add(ctx.from.id);
  languages[ctx.from.id] = "uz"; 

  return ctx.reply(
    "👋 Assalomu alaykum! Botga xush kelibsiz 😊",
    Markup.keyboard([
      ["📋 Menu", "⚙️ Sozlamalar"],
      ["ℹ️ Biz haqimizda", "🛒 Savat"]
    ]).resize()
  );
});

bot.help((ctx) => ctx.reply("❓ Yordam uchun admin bilan bog‘laning: @admin"));

bot.hears("📋 Menu", (ctx) => {
  return ctx.reply(
    "📋 Asosiy menu:",
    Markup.inlineKeyboard([
      [Markup.button.callback("🛍 Mahsulotlar", "products")],
      [Markup.button.callback("📊 Statistika", "stats")]
    ])
  );
});

bot.hears("⚙️ Sozlamalar", (ctx) => {
  return ctx.reply(
    "⚙️ Tilni tanlang:",
    Markup.inlineKeyboard([
      [Markup.button.callback("🇺🇿 O‘zbekcha", "lang_uz"), Markup.button.callback("🇬🇧 English", "lang_en")]
    ])
  );
});

bot.hears("ℹ️ Biz haqimizda", (ctx) => {
  return ctx.reply("📌 Bu bot ta’limiy maqsadida yozildi 🚀");
});


bot.hears("🛒 Savat", (ctx) => {
  const cart = carts[ctx.from.id] || [];
  if (cart.length === 0) return ctx.reply("🛒 Savatingiz bo‘sh");
  return ctx.reply("🛒 Savatingiz:\n" + cart.map((c, i) => `${i + 1}. ${c}`).join("\n"),
    Markup.inlineKeyboard([[Markup.button.callback("❌ Savatni tozalash", "clear_cart")]]));
});

bot.on("inline_query", (ctx) => {
  const query = ctx.inlineQuery.query.toLowerCase();
  const results = [
    {
      type: "article",
      id: "1",
      title: "Salom",
      input_message_content: { message_text: "👋 Salom!" },
    },
    {
      type: "article",
      id: "2",
      title: "Yaxshimisiz?",
      input_message_content: { message_text: "😊 Yaxshimisiz?" },
    },
  ].filter(r => r.title.toLowerCase().includes(query));

  ctx.answerInlineQuery(results);
});


bot.action("products", (ctx) => {
  ctx.reply(
    "🛍 Mahsulotlar ro‘yxati:",
    Markup.inlineKeyboard([
      [Markup.button.callback("🍏 Olma", "add_apple")],
      [Markup.button.callback("🍊 Apelsin", "add_orange")],
      [Markup.button.callback("🍌 Banan", "add_banana")]
    ])
  );
});

bot.action("stats", (ctx) => {
  ctx.reply(`📊 Statistika:\n👤 Foydalanuvchilar soni: ${users.size}`);
});

bot.action("lang_uz", (ctx) => {
  languages[ctx.from.id] = "uz";
  ctx.reply("🇺🇿 Til o‘zbekchaga o‘zgartirildi ✅");
});

bot.action("lang_en", (ctx) => {
  languages[ctx.from.id] = "en";
  ctx.reply("🇬🇧 Language switched to English ✅");
});

bot.action(/^add_(.+)/, (ctx) => {
  const product = ctx.match[1];
  if (!carts[ctx.from.id]) carts[ctx.from.id] = [];
  carts[ctx.from.id].push(product);
  ctx.reply(`✅ ${product} savatga qo‘shildi!`);
});

bot.action("clear_cart", (ctx) => {
  carts[ctx.from.id] = [];
  ctx.reply("🧹 Savat tozalandi ✅");
});

bot.on(message("text"), (ctx) => {
  return ctx.reply(`🔄 Siz yozdingiz: ${ctx.message.text}`);
});

bot.launch();
console.log("🚀 Bot ishga tushdi");


process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
