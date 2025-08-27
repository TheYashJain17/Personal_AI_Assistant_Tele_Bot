import { config } from "dotenv";
import { Context, Middleware, Scenes, session, Telegraf } from "telegraf";

import createOneTimeReminderWizard from "./src/utilities/commands/createOneTimeReminder.command";
import createRecurringReminderWizard from "./src/utilities/commands/createRecurringReminder.command";
import userInputHandler from "./src/utilities/handlers/userInput.handler";

import connectToDB from "./connection/connection";
import { addUserToDB } from "./controllers/user.controller";
import { UserSchema } from "./types/types";
import deleteOneTimeReminderWizard from "./src/utilities/commands/deleteOneTimeReminder.command";



config();

const bot = new Telegraf(process.env.TELEGRAM_BOT_API as string);
const stage = new Scenes.Stage([createOneTimeReminderWizard, createRecurringReminderWizard, deleteOneTimeReminderWizard]);

bot.use(session());
bot.use(stage.middleware() as unknown as Middleware<Context>);

bot?.command("start", async(ctx: Context) => {

    const commands: string[] = ["/remindMe", "/remindMeAgain"];

    console.log("the context we are getting is", ctx.from);

    const user: UserSchema = await addUserToDB(ctx.from?.first_name as string, ctx.from?.username as string , ctx.from?.id?.toString() as string) as UserSchema;

    // console.log("The Registerred user is", user);
 
    ctx?.reply(`Welcome Mr ${user.first_name} In Your Personal Telegram Bot\nHere is the list of commands you can run\n${commands?.join("\n")}`);
    

})

userInputHandler(bot);

connectToDB();
bot.launch();

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));