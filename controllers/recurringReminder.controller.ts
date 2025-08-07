import RecurringReminder from "../modelsAndSchemas.ts/recurringReminder.model";
import { RecurringReminderSchema } from "../types/types";

export const addRecurringReminderToDB = async(tele_id: string, reminder_message: string, reminder_time: string):Promise<RecurringReminderSchema | void> => {

    try {
        
        if(!tele_id || !reminder_message || !reminder_time){

            throw new Error("Please Provide All Data");

        }

        const recurringReminder = await RecurringReminder.create({tele_id,reminder_message,reminder_time});

        await recurringReminder?.save();

        if(!recurringReminder){

            throw new Error("Failed To Add Recurring Reminder To DB");

        }

        return recurringReminder;


    } catch (error) {

        console.log(error);

        throw new Error(JSON.stringify(error));
        
    }

}