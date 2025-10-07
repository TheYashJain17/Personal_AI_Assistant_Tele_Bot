import { Context, Scenes, Telegraf } from "telegraf";
// import { createOneTimeReminder } from "../commands/createOneTimeReminder.command";
// import { createRecurringReminder } from "../commands/createRecurringReminder.command";
import { WizardContext } from "telegraf/typings/scenes";
import { deleteOneTimeReminder, getAllOneTimeRemindersForAUser } from "../../../controllers/onetimeReminder.controller";
import { deleteRecurringReminder, getAllRecurringReminders } from "../../../controllers/recurringReminder.controller";
import getAllOneTimeRemindersForUser from "../commands/getAllOneTimeRemindersForUser.command";
import getAllRecurringRemindersForUser from "../commands/getAllRecurringRemindersForUser.command";
import getFilteredData from "../commands/checkingRawData";
import getAllClickUpTasksForUser from "../commands/getAllClickUpTasksForUser.command";

const userInputHandler = async(bot: Telegraf): Promise<void> => {

    bot.on("text", async(ctx: Context) => {

        const userInput = ctx?.text;

        const userId = ctx?.from?.id;

        console.log("the user input i am getting is", userInput)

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

            await getAllClickUpTasksForUser(ctx);
            return;

        }

    })

}

export default userInputHandler;    