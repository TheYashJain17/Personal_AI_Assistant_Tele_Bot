import { Context, Telegraf } from "telegraf";
// import { createOneTimeReminder } from "../commands/createOneTimeReminder.command";
// import { createRecurringReminder } from "../commands/createRecurringReminder.command";
import { WizardContext } from "telegraf/typings/scenes";
import getFilteredData from "../commands/checkingRawData";
import { activeReminderWindows } from "../commands/createOneTimeReminder.command";
import getAllClickUpTasksForUser from "../commands/getAllClickUpTasksForUser.command";
import getAllOneTimeRemindersForUser from "../commands/getAllOneTimeRemindersForUser.command";
import getAllRecurringRemindersForUser from "../commands/getAllRecurringRemindersForUser.command";
import nodeCron from "node-cron";


const userInputHandler = async(bot: Telegraf): Promise<void> => {

    bot.on("text", async(ctx: Context) => {

        const userInput = ctx?.text;

        const userId = ctx?.from?.id;

        // userChatId = userId as number;

        console.log("the user input i am getting is", userInput)    
        
        for (const [key, value] of activeReminderWindows.entries()) {
        if (key.startsWith(userId?.toString() as string)) {
           
            clearTimeout(value.timeout);
            activeReminderWindows.delete(key);  

            const [, reminderId] = key.split("_");
 
            await (ctx as WizardContext).scene.enter("reschedulereminder-wizard", {
                reminderId,
                reminderText: value.reminderText,
            });

            return;
        }
    }

        if(userInput === "/remindMe"){

            await (ctx as WizardContext)?.scene.enter("createonetimereminder-wizard");
            return;

        }else if (userInput === "/remindMeAgain"){

            await (ctx as WizardContext).scene.enter("createrecurringreminder-wizard");
            return;

        }else if (userInput === "/getAllOneTimeReminders"){

            await getAllOneTimeRemindersForUser(ctx);

        }else if (userInput === "/getAllRecurringReminders"){

            await getAllRecurringRemindersForUser(ctx);

        }else if (userInput === "/getData"){

            await getFilteredData(ctx);

        } else if (userInput === "/deleteOneTimeReminder"){

            await (ctx as WizardContext).scene.enter("deleteOneTimeReminder-wizard");
            return;

        } else if (userInput === "/deleteRecurringReminder"){

           await (ctx as WizardContext).scene.enter("deleteRecurringTimeReminder-wizard");
           return;

        } else if (userInput === "/getMyClickupTasks"){

            // await getAllClickUpTasksForUser(bot, userChatId);
            await getAllClickUpTasksForUser(ctx);
            return;

        }

    })



}


export default userInputHandler;    