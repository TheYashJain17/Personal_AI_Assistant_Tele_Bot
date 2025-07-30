import { Context, Telegraf } from "telegraf";
import {config} from "dotenv";

import nodeCron, {ScheduledTask} from "node-cron";
// import { createReminder } from "./src/utilities/commands/createReminder.command";

const activeCronJobs = new Map<string , ScheduledTask>

config();

const bot = new Telegraf(process.env.TELEGRAM_BOT_API as string);

bot?.command("start", (ctx: Context) => {

    const commands: string[] = ["/remindMe"];
 
    ctx?.reply(`Welcome Mr Yash Jain In Your Personal Telegram Bot\nHere is the list of commands you can run\n${commands?.join("\n")}`);
    

})

bot.command("remindMe", (ctx: Context) => {

    // createReminder(bot,ctx)


})


bot.launch();

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));