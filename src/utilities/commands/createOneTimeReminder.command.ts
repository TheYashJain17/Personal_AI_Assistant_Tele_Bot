import * as chrono from "chrono-node";
import nodeSchedule from "node-schedule";
import { Context, Telegraf } from "telegraf";
import compromise from "compromise";

export const createOneTimeReminder = async (bot: Telegraf, ctx: Context): Promise<void> => {

    try {

        console.log("is it here?")


        ctx.reply("Please Provide Time and Subject For Reminder");

        bot.on("text", (ctx: Context) => {

            const message = ctx.text;
            const now = new Date();
            // console.log("The current date is", now);

            // console.log("The message we are getting is", message);

            // console.log("the parsed message i am getting is", chrono.parse(message as string)[0]);

            const parsedResults = chrono.parse(message as string);

            const parsedData = parsedResults[0];

            const parsedText = parsedData?.text;

            const parsedIndex = parsedData?.index;

            const beforeTimeText = message?.slice(0, parsedIndex);

            const afterTimeText = message?.slice(parsedIndex + parsedText.length);

            const extractedText = `${beforeTimeText} ${afterTimeText?.trim()}`;

            // console.log("The extracted text is", extractedText);

            const formattedTime = chrono.parseDate(message as string, now) as Date;
            if (formattedTime && extractedText) {

                ctx.reply("Okay Sir I Have Scheduled Your Reminder");

                nodeSchedule.scheduleJob(formattedTime, () => {

                    console.log("Its Working Fine");

                    ctx?.reply(extractedText);

                    bot.on("text", async (ctx: Context) => {

                        const newMessage = ctx.text;

                        const newParsedResults = chrono.parse(newMessage as string);

                        const newParsedData = newParsedResults[0];

                        const newParsedText = newParsedData?.text;

                        const newParsedIndex = newParsedData?.index;

                        const newBeforeTimeText = message?.slice(0, newParsedIndex);

                        const newAfterTimeText = message?.slice(newParsedIndex + newParsedText.length);

                        const newExtractedText = `${newBeforeTimeText} ${newAfterTimeText?.trim()}`;

                        console.log("The extracted text is", extractedText);

                        const newFormattedTime = chrono.parseDate(newMessage as string, now) as Date;

                        if(newFormattedTime && newExtractedText){

                            ctx?.reply("Okay Sir I Have Rescheduled Your Reminder");
                            
                            nodeSchedule.scheduleJob(newFormattedTime , () => {

                                ctx?.reply(extractedText)

                            })

                        }



                    })

                })
            }

        })

        // bot.on("text", (ctx: Context) => {

        //     const message = ctx.text;

        //     const docs = compromise(message as string);

        //     const result = docs.match("#Date+").out("text");

        //     console.log("The parsed data is", result);

        // })



    } catch (error) {

        console.log(error);

    }

}



 