import { Context, Scenes, Telegraf } from "telegraf";
// import { createOneTimeReminder } from "../commands/createOneTimeReminder.command";
// import { createRecurringReminder } from "../commands/createRecurringReminder.command";
import { WizardContext } from "telegraf/typings/scenes";
import { getAllOneTimeRemindersForAUser } from "../../../controllers/onetimeReminder.controller";
import { getAllRecurringReminders } from "../../../controllers/recurringReminder.controller";
import getAllOneTimeRemindersForUser from "../commands/getAllOneTimeRemindersForUser.command";
import getAllRecurringRemindersForUser from "../commands/getAllRecurringRemindersForUser.command";
import getFilteredData from "../commands/checkingRawData";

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

        }

    })

}

export default userInputHandler;    