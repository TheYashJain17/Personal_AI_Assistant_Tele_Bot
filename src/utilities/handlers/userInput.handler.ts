import { Context, Scenes, Telegraf } from "telegraf";
// import { createOneTimeReminder } from "../commands/createOneTimeReminder.command";
// import { createRecurringReminder } from "../commands/createRecurringReminder.command";
import { WizardContext } from "telegraf/typings/scenes";

const userInputHandler = async(bot: Telegraf): Promise<void> => {

    bot.on("text", async(ctx: Context) => {

        const userInput = ctx?.text;

        console.log("the user input i am getting is", userInput)

        if(userInput === "/remindMe"){

            await (ctx as WizardContext)?.scene.enter("createonetimereminder-wizard");
            return;

        }else{

            await (ctx as WizardContext).scene.enter("createrecurringreminder-wizard");
            return;

        }

    })

}

export default userInputHandler;