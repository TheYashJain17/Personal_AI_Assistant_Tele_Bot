import * as chrono from "chrono-node";
import nodeSchedule from "node-schedule";
import { Context, Scenes} from "telegraf";
import { CreateOneTimeReminderContext } from "../../../types/types";
import { addOneTimeReminderToDB, deleteOneTimeReminder } from "../../../controllers/onetimeReminder.controller";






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

//  const createOneTimeReminder = async (ctx: Context): Promise<void> => {

//     try {

//         ctx.reply("Please Provide Time and Subject For Reminder");

//         const message = ctx.text;
//         const now = new Date();


//         const extractedText = _extractText(message as string);
//         const formattedTime = chrono.parseDate(message as string, now) as Date;

//         if (formattedTime && extractedText) {

//             ctx.reply("Okay Sir I Have Scheduled Your Reminder");

//             nodeSchedule.scheduleJob(formattedTime, () => {

//                 console.log("Its Working Fine");

//                 ctx?.reply(`Sir Its Time For: ${extractedText}`);

//             })
//         }

//         return;



//     } catch (error) {

//         console.log(error);

//     }

// }

const createOneTimeReminderWizard = new Scenes.WizardScene<CreateOneTimeReminderContext>(


    "createonetimereminder-wizard",


    async(ctx) => {

        ctx?.reply("Sir, Please Provide Time and Subject For Reminder");
        return ctx?.wizard?.next();

    },
    async(ctx: any) => {

        ctx.wizard.state.command = ctx.message!.text;

        const {command} = ctx.wizard.state;

        console.log("the command i am getting is", command)

        const now = new Date();

        const extractedText = _extractText(command);
        const extractedTime = chrono.parseDate(command as string , now);

        if(!extractedText){

            ctx.reply("Sir, Reminder Text Is Missing");
            return;

        }

        if(!extractedTime){

            ctx.reply("Sir, Reminder Time Is Missing");
            return;

        }

        const cleanedUpText = extractedText?.toString()?.trim();

       
        const addedReminder = await addOneTimeReminderToDB(ctx.from?.id?.toString() as string, cleanedUpText, extractedTime?.toString());

        console.log("The added reminder is", addedReminder);

        if(!addedReminder){

            ctx.reply("Failed To Schedule The Reminder");
            return;

        }

         ctx?.reply("Sir, I Have Scheduled Your Reminder");

         console.log("The extracted Time we are getting is", extractedTime);

        nodeSchedule.scheduleJob(extractedTime, async() => {

            ctx?.reply(`Sir, Its Time For ${cleanedUpText}`);

            const currentTimeInMinutes = new Date().getMinutes();

            const currentTime = new Date().getTime();

            console.log("The current time in minutes is", currentTimeInMinutes);
            console.log("The current time is", currentTime);




            await deleteOneTimeReminder(cleanedUpText);

        })

        return ctx.scene.leave();

    }

)







export default createOneTimeReminderWizard;