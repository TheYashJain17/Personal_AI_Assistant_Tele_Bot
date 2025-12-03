import * as chrono from "chrono-node";
import nodeSchedule from "node-schedule";
import { Context, Scenes } from "telegraf";
import { CreateOneTimeReminderContext } from "../../../types/types";
import { addOneTimeReminderToDB, deleteOneTimeReminder } from "../../../controllers/onetimeReminder.controller";
import { WizardContext } from "telegraf/typings/scenes";
import extractText from "../../utils/extractTextForReminder";
import { extractTimeFromOneTimeReminder } from "../../utils/extractTimeForOneTimeReminder";






// activeReminderStore.ts
export const activeReminderWindows = new Map<string, { timeout: NodeJS.Timeout, reminderText: string }>();



const createOneTimeReminderWizard = new Scenes.WizardScene<CreateOneTimeReminderContext>(


    "createonetimereminder-wizard",


    async (ctx) => {

        ctx?.reply("Sir, Please Provide Time and Subject For Reminder");
        return ctx?.wizard?.next();

    },
    async (ctx: any) => {

        ctx.wizard.state.command = ctx.message!.text;

        const userId = ctx.from?.id;

        const { command } = ctx.wizard.state;



        console.log("the command i am getting is", command)

        const now = new Date();

        const extractedText = extractText(command);
        // const extractedTime = chrono.parseDate(command as string, now);

        const extractedTime = extractTimeFromOneTimeReminder(command);

        console.log("The extracted time i am getting is", extractedTime)


        if (!extractedText) {

            ctx.reply("Sir, Reminder Text Is Missing");
            return;

        }

        if (!extractedTime) {

            ctx.reply("Sir, Reminder Time Is Missing");
            return;

        }

        const cleanedUpText = extractedText?.toString()?.trim();


        const addedReminder = await addOneTimeReminderToDB(ctx.from?.id?.toString() as string, cleanedUpText, extractedTime?.toString());

        console.log("The added reminder is", addedReminder);

        if (!addedReminder) {

            ctx.reply("Failed To Schedule The Reminder");
            return;

        }

        ctx?.reply("Sir, I Have Scheduled Your Reminder");

        console.log("The extracted Time we are getting is", extractedTime);

        nodeSchedule.scheduleJob(extractedTime, async () => {

            ctx.sendMessage(`Sir, Its Time For ${cleanedUpText}`);

            const currentTimeInMinutes = Math.floor(new Date().getTime() / 60000);
            const futureTimeInMinutes = currentTimeInMinutes + 2;
            const reminderKey = `${userId}_${addedReminder?._id}`;

            const timeout = setTimeout(async () => {
                await deleteOneTimeReminder(cleanedUpText);
                activeReminderWindows.delete(reminderKey);
            }, 2 * 60 * 1000);

            activeReminderWindows.set(reminderKey, { timeout, reminderText: cleanedUpText });

        })

        return ctx.scene.leave();

    }

)







export default createOneTimeReminderWizard;