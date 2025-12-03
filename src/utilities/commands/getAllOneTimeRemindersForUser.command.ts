import { Context } from "telegraf";
import { getAllOneTimeRemindersForAUser } from "../../../controllers/onetimeReminder.controller";
import { OneTimeReminderSchema } from "../../../types/types";

import cronstrue from "cronstrue";

const getAllOneTimeRemindersForUser = async(ctx: Context): Promise<void> => {

    try {

        const tele_id = ctx?.from?.id;

        if(!tele_id){

            throw new Error("Please Provide User Tele Id");

        }

        const allOneTimeReminders = await getAllOneTimeRemindersForAUser(tele_id?.toString());

        const configuredOneTimeReminders = allOneTimeReminders?.map((oneTimeReminder: OneTimeReminderSchema) => {

            return {

                message: oneTimeReminder?.reminder_message,
                reminderTime: cronstrue.toString(oneTimeReminder?.reminder_time, {verbose: true})

            }

        })

        // console.log("The configured reminders are", configuredOneTimeReminders);

        await ctx?.reply(`Your One Time Reminders Are\n\n${configuredOneTimeReminders?.map((configuredReminder) => `Message: ${configuredReminder?.message}\nReminderTime: ${configuredReminder?.reminderTime}`)?.join("\n\n")}`)
        
    } catch (error) {

        console.log(error);

        throw error;
        
    }

}

export default getAllOneTimeRemindersForUser;