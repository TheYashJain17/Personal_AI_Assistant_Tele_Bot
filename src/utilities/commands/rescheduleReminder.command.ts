import { Context, Scenes } from "telegraf";
import { RescheduleReminderContext } from "../../../types/types";
import { WizardContext } from "telegraf/typings/scenes";

import nodeSchedule from "node-schedule";

import * as chrono from "chrono-node";
import rescheduleOneTimeReminder from "../../utils/rescheduleOneTimeReminder";

const rescheduleReminder = new Scenes.WizardScene<RescheduleReminderContext>(

    "reschedulereminder-wizard",

    async (ctx: any) => {


        const { reminderId, reminderText } = (ctx as any).scene.state;

        (ctx as WizardContext).state.reminderId = reminderId;
        (ctx as WizardContext).state.reminderText = reminderText;

        const newTimeCommand = ctx.message!.text;

        console.log("The new time we are getting is", newTimeCommand);

        if (!newTimeCommand) {

            await ctx.reply("Please Provide Time To Reschedule The Task");
            return;

        }

        const now = new Date();

        const formattedTime = chrono.parseDate(newTimeCommand as string, now);

        console.log("The new formatted time we are getting is", formattedTime);

        const rescheduledReminder = await rescheduleOneTimeReminder(reminderId, formattedTime?.toString() as string);

        console.log("The rescehduled Reminder is", rescheduledReminder);

        if(!rescheduledReminder){

            await ctx.reply("Failed To Reschedule The Reminder");
            return;

        }

        ctx.reply("Sir I Have Rescheduled Your Reminder");

        nodeSchedule.scheduleJob(formattedTime as Date, () => {

            ctx.reply(`Sir Its Time For ${reminderText}`)

        })

    }


)


export default rescheduleReminder;