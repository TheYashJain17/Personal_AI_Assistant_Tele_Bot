import { Context, Telegraf } from "telegraf";
import { createOneTimeReminder } from "../commands/createOneTimeReminder.command";
import { createRecurringReminder } from "../commands/createRecurringReminder.command";

const userInputHandler = async(bot: Telegraf): Promise<void> => {

    bot.on("text", (ctx: Context) => {

        const userInput = ctx?.text;

        console.log("the user input i am getting is", userInput)

        if(userInput === "/remindMe"){

            createOneTimeReminder(ctx);
            return;

        }else{

            createRecurringReminder(ctx);
            return;

        }

    })

}

export default userInputHandler;