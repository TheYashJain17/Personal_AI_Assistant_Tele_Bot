import { config } from "dotenv";
import { Context, Middleware, Scenes, session, Telegraf } from "telegraf";

import createOneTimeReminderWizard from "./src/utilities/commands/createOneTimeReminder.command";
import createRecurringReminderWizard from "./src/utilities/commands/createRecurringReminder.command";
import userInputHandler from "./src/utilities/handlers/userInput.handler";

import connectToDB from "./connection/connection";
import { addUserToDB } from "./controllers/user.controller";
import { UserSchema } from "./types/types";
import deleteOneTimeReminderWizard from "./src/utilities/commands/deleteOneTimeReminder.command";
import { getAllRecurringReminders } from "./controllers/recurringReminder.controller";
import deleteRecurringReminderWizard from "./src/utilities/commands/deleteRecurringReminder";
import { sceduleRecurringReminders } from "./src/utils/scheduleRecurringReminders";
import { getClickUpTasks } from "./controllers/clickupTasks.controller";
import rescheduleReminder from "./src/utilities/commands/rescheduleReminder.command";
import nodeCron from "node-cron";
import getAllClickUpTasksForUser from "./src/utilities/commands/getAllClickUpTasksForUser.command";
import { getAllOneTimeRemindersForAUser } from "./controllers/onetimeReminder.controller";
import { scehduleOneTimeReminders } from "./src/utils/scheduleOneTimeReminders";



config();

const bot = new Telegraf(process.env.TELEGRAM_BOT_API as string);
const stage = new Scenes.Stage([createOneTimeReminderWizard, createRecurringReminderWizard, deleteOneTimeReminderWizard, deleteRecurringReminderWizard, rescheduleReminder] as unknown as Scenes.BaseScene<Scenes.WizardContext<any>>[]) ;
// const stage = new Scenes.Stage([deleteOneTimeReminderWizard, deleteRecurringReminderWizard]);

bot.use(session());
bot.use(stage.middleware() as unknown as Middleware<Context>);



bot?.command("start", async(ctx: Context) => {

    const commands: string[] = ["/remindMe", "/remindMeAgain", "/deleteOneTimeReminder", "/deleteRecurringReminder", "/getMyClickupTasks"];
    // const commands: string[] = ["/deleteOneTimeReminder", "/deleteRecurringReminder"];
    
    // console.log("the context we are getting is", ctx.from);

    const user: UserSchema = await addUserToDB(ctx.from?.first_name as string, ctx.from?.username as string , ctx.from?.id?.toString() as string) as UserSchema;

    const allRecurringReminders = await getAllRecurringReminders(ctx?.from?.id?.toString() as string);

    // console.log("All recurring reminders are", allRecurringReminders);

        if(!allRecurringReminders){

            throw new Error("There are no recurring reminders");

        }

        await sceduleRecurringReminders(allRecurringReminders, ctx);

        await scehduleOneTimeReminders(ctx);

        nodeCron.schedule("*/60 * * * *", async() => {

        await getAllClickUpTasksForUser(ctx);

    })


    // console.log("The Registerred user is", user);
 
    ctx?.reply(`Welcome Mr ${user.first_name} In Your Personal Telegram Bot\nHere is the list of commands you can run\n${commands?.join("\n")}`);
    

})

userInputHandler(bot);

connectToDB();
bot.launch();

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));