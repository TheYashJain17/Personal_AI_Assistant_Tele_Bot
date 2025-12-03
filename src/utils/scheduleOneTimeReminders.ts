import { Context } from "telegraf";
import { getAllOneTimeRemindersForAUser } from "../../controllers/onetimeReminder.controller";
import nodeCron from "node-cron";

export const scehduleOneTimeReminders = async(ctx: Context): Promise<void> => {

    try {
        
        const allOneTimeReminders = await getAllOneTimeRemindersForAUser(ctx?.chat?.id?.toString() as string);

        if(!allOneTimeReminders || allOneTimeReminders?.length === 0){

            throw new Error("There are no one time remonders");

        }

        // console.log("All one time reminders are",allOneTimeReminders);

        for(let i=0; i < allOneTimeReminders?.length; i++){


            nodeCron?.schedule(allOneTimeReminders[i]?.reminder_time, () => {

                ctx?.reply(`Sir Its Reminder For ${allOneTimeReminders[i]?.reminder_message}`);

            })

        }

        console.log("All Onetime Reminders has been scheduled successfully");


    } catch (error) {

        console.log(error);
        
    }

}