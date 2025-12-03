import mongoose from "mongoose";
import OneTimeReminder from "../modelsAndSchemas.ts/oneTimeReminder.model";
import User from "../modelsAndSchemas.ts/user.model";
import { OneTimeReminderSchema } from "../types/types";
import nodeCron from "node-cron";

export const addOneTimeReminderToDB = async(tele_id: string, reminder_message: string, reminder_time: string): Promise<OneTimeReminderSchema | void> => {

    try {
        
        if(!tele_id || !reminder_message || !reminder_time){

            throw new Error("Please Provide All Data");

        }

        const oneTimeReminder: OneTimeReminderSchema = await OneTimeReminder.create({tele_id,reminder_message,reminder_time}) as OneTimeReminderSchema;

        await oneTimeReminder?.save();
        
        if(!oneTimeReminder){

            throw new Error("Failed To Add One time Reminder Into DB");

        }

        const user = await User.findOne({tele_id});

        if(!user){

            throw new Error("User Doesnt Exist , Please Register Yourself First");

        }

        const newlyAddedOneTimeReminderId: mongoose.Types.ObjectId = oneTimeReminder?._id as mongoose.Types.ObjectId;

        user.oneTimeReminders?.push(newlyAddedOneTimeReminderId);

        await user.save();

        return oneTimeReminder;


    } catch (error) {

        console.log(error);

        throw new Error(JSON.stringify(error));
        
    }

}

export const getAllOneTimeRemindersForAUser = async(tele_id: string): Promise<OneTimeReminderSchema[] | void> => {

    try {

        if(!tele_id){

            throw new Error("Please Provide Tele Id of the user");

        }

        const existingUser = await User.findOne({tele_id}).populate("oneTimeReminders");

        if(!existingUser){

            throw new Error("User Doesnt Exist");

        }

        // console.log("The exsisting user we are getting is ", existingUser);

        
        if(!existingUser?.oneTimeReminders || existingUser?.oneTimeReminders?.length <= 0){
            
            throw new Error("There are no one time reminders of this user");
            
        }
        const allOneTimeReminders: OneTimeReminderSchema[] = ( existingUser?.oneTimeReminders) as unknown as OneTimeReminderSchema[];
        
        const filteredOneTimeReminders = allOneTimeReminders?.filter((oneTimeReminder: OneTimeReminderSchema) => oneTimeReminder?.is_notified === false);

        // console.log("The one time reminders for a user are", allOneTimeReminders);

        return filteredOneTimeReminders;

        
    } catch (error) {
        
        console.log(error);
        
    }

}


export const toggleOneTimeReminderStatus = async(id: string, status: boolean): Promise<void> => {

    try {
        
        if(!id || !status){

            throw new Error("Please Provide Both tele_id As Well As status");

        }

        const updatedOneTimeReminder = await OneTimeReminder.findOneAndUpdate({_id: id}, {is_notified: status}, {new: true});

        if(!updatedOneTimeReminder){

            throw new Error("Couldnt Find The Reminder");

        }

        await updatedOneTimeReminder?.save();

    } catch (error) {

        console.log(error);

        throw new Error(JSON.stringify(error));
        
    }

}


export const deleteOneTimeReminder = async(reminder_message: string): Promise<void | number> => {

    try {
        
        if(!reminder_message){

            throw new Error("Please Provide Reminder Message");
            
        }

        console.log("The one time reminder message i am getting is", reminder_message);

        const deletedReminder = await OneTimeReminder.deleteOne({reminder_message});

        if(!deletedReminder){

            throw new Error("Failed To Delete The OneTime Reminder");

        }

        console.log("OneTime Reminder deleted successfully", deletedReminder);

        return deletedReminder?.deletedCount;

    } catch (error) {

        console.log(error);

        throw error;
        
    }

}

