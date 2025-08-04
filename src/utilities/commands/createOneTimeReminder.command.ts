import * as chrono from "chrono-node";
import nodeSchedule from "node-schedule";
import { Context, Telegraf } from "telegraf";
import compromise from "compromise";



const _extractText = (message: string): string | null => {

    try {

        const parsedResults = chrono.parse(message as string);

        const parsedData = parsedResults[0];

        const parsedText = parsedData?.text;

        const parsedIndex = parsedData?.index;

        const beforeTimeText = message?.slice(0, parsedIndex);

        const afterTimeText = message?.slice(parsedIndex + parsedText.length);

        return `${beforeTimeText} ${afterTimeText?.trim()}`;

    } catch (error) {

        console.log(error);
        return null;

    }

}

export const createOneTimeReminder = async (bot: Telegraf, ctx: Context): Promise<void> => {

    try {

        ctx.reply("Please Provide Time and Subject For Reminder");

        bot.on("text", (ctx: Context) => {

            const message = ctx.text;
            const now = new Date();


            const extractedText = _extractText(message as string);
            const formattedTime = chrono.parseDate(message as string, now) as Date;

            if (formattedTime && extractedText) {

                ctx.reply("Okay Sir I Have Scheduled Your Reminder");

                nodeSchedule.scheduleJob(formattedTime, () => {

                    console.log("Its Working Fine");

                    ctx?.reply(`Sir Its Time For: ${extractedText}`);

                })
            }

        })




    } catch (error) {

        console.log(error);

    }

}



