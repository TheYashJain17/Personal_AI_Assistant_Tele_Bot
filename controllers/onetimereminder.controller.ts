import OneTimeReminder from "../modelsAndSchemas.ts/oneTimeReminder.model";
import { OneTimeReminderSchema } from "../types/types";

export const addOneTimeReminderToDB = async(tele_id: string, reminder_message: string, reminder_time: string): Promise<OneTimeReminderSchema | void> => {

    try {
        
        if(!tele_id || !reminder_message || !reminder_time){

            throw new Error("Please Provide All Data");

        }

        const oneTimeReminder = await OneTimeReminder.create({tele_id,reminder_message,reminder_time});

        await oneTimeReminder?.save();
        
        if(!oneTimeReminder){

            throw new Error("Failed To Add One time Reminder Into DB");

        }

        return oneTimeReminder;


    } catch (error) {

        console.log(error);

        throw new Error(JSON.stringify(error));
        
    }

}