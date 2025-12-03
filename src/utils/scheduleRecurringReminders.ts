import nodeCron from "node-cron";
import { RecurringReminderSchema } from "../../types/types";
import { Context } from "telegraf";

export const sceduleRecurringReminders = async(recurringReminders: RecurringReminderSchema[], ctx: Context): Promise<void> => {

    try {
        
        if(recurringReminders?.length ===0 || !recurringReminders){

            throw new Error("There are no recurring reminders for the user");

        }

        for(let i=0; i < recurringReminders?.length; i++){

            // console.log("The reminder time we are getting is", recurringReminders[i]?.reminder_time);

            nodeCron.schedule(recurringReminders[i].reminder_time, () => {

                // console.log("Calling from inside the nodecron schedule")

                ctx.reply(`Sir Its Reminder For ${recurringReminders[i].reminder_message}`)

            })

        }

        console.log("All Recurring Reminders has been scheduled successfully");

    } catch (error) {

        console.log(error);
        
    }

}