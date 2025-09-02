import mongoose from "mongoose";
import RecurringReminder from "../modelsAndSchemas.ts/recurringReminder.model";
import User from "../modelsAndSchemas.ts/user.model";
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

        const user = await User.findOne({tele_id});

           if(!user){

            throw new Error("User Doesnt Exist , Please Register Yourself First");

        }

        user?.recurringReminders?.push(recurringReminder?._id as unknown as mongoose.Types.ObjectId);

        await user?.save();

        return recurringReminder;


    } catch (error) {

        console.log(error);

        throw new Error(JSON.stringify(error));
        
    }

}

export const getAllRecurringReminders = async(tele_id: string):Promise<RecurringReminderSchema[] | void> => {

    try {
        
        if(!tele_id){

            throw new Error("Please Provide Tele Id Of the user.");

        }

        const existingUser = await User.findOne({tele_id}).populate("recurringReminders");

        if(!existingUser){

            throw new Error("User Doesnt Exist");

        }


        if(!existingUser?.recurringReminders || existingUser?.recurringReminders?.length <= 0){

            throw new Error("There are no recurring reminders for the user");

        }

        const allRecurringReminders: RecurringReminderSchema[] = (existingUser?.recurringReminders as unknown) as RecurringReminderSchema[];

        // console.log("all recurring reminders for a user are", allRecurringReminders);

        return allRecurringReminders;

    } catch (error) {

        console.log(error);

        // throw new Error(JSON.stringify(error));
        
    }

}

export const deleteRecurringReminder = async(reminder_message: string): Promise<void | number> => {

    try {
        
        if(!reminder_message){

            throw new Error("Please Provide Reminder Message Of The Recurring Reminder To Delete");

        }

        const deletedReminder = await RecurringReminder.deleteOne({reminder_message});

        if(!deletedReminder){

            throw new Error("Failed To Delete Recurring Reminder")

        }

        console.log("The Deleted Recurring Reminder is", deletedReminder);

        return deletedReminder?.deletedCount;

    } catch (error) {

        console.log(error);

        throw error;
        
    }

}