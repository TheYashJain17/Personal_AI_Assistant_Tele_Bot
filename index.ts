import { config } from "dotenv";
import { Context, Middleware, Scenes, session, Telegraf } from "telegraf";

import createOneTimeReminderWizard from "./src/utilities/commands/createOneTimeReminder.command";
import createRecurringReminderWizard from "./src/utilities/commands/createRecurringReminder.command";
import userInputHandler from "./src/utilities/handlers/userInput.handler";



config();

const bot = new Telegraf(process.env.TELEGRAM_BOT_API as string);
const stage = new Scenes.Stage([createOneTimeReminderWizard, createRecurringReminderWizard]);

bot.use(session());
bot.use(stage.middleware() as unknown as Middleware<Context>);

bot?.command("start", (ctx: Context) => {

    const commands: string[] = ["/remindMe", "/remindMeAgain"];
 
    ctx?.reply(`Welcome Mr Yash Jain In Your Personal Telegram Bot\nHere is the list of commands you can run\n${commands?.join("\n")}`);
    

})

userInputHandler(bot);


bot.launch();

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));