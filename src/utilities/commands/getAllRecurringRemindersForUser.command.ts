import { Context } from "telegraf";
import { getAllRecurringReminders } from "../../../controllers/recurringReminder.controller";
import { RecurringReminderSchema } from "../../../types/types";
import cronstrue from "cronstrue";

const getAllRecurringRemindersForUser = async(ctx: Context): Promise<void> => {

    try {
        
        const tele_id: string = ctx?.from?.id?.toString() as string;

        if(!tele_id){

            throw new Error("Please Provide Tele Id");

        }

        const allRecurringReminders = await getAllRecurringReminders(tele_id);

        const configuredReucrringReminders = allRecurringReminders?.map((recurringReminder: RecurringReminderSchema) => {

            return {

                message: recurringReminder?.reminder_message,
                reminderTime: cronstrue?.toString(recurringReminder?.reminder_time, {verbose: true})

            }

        });

        console.log("The configured recurring reminders are", configuredReucrringReminders);

        await ctx?.reply(`Your Recurring Reminders Are\n\n${configuredReucrringReminders?.map((configuredReminder) => `Message: ${configuredReminder?.message}\nReminderTime: ${configuredReminder?.reminderTime}`)?.join("\n\n")}`)



    } catch (error) {

        console.log(error);
        throw error;
        
    }

}


export default getAllRecurringRemindersForUser;