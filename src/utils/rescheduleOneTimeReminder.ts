import OneTimeReminder from "../../modelsAndSchemas.ts/oneTimeReminder.model";
import { OneTimeReminderSchema } from "../../types/types";

const rescheduleOneTimeReminder = async(oneTimeReminerId: string, updatedTime: string): Promise<OneTimeReminderSchema |  void> => {

    try {

        if(!oneTimeReminerId || !updatedTime){

            throw new Error("Please Provide All Data");

        }

        const targetReminder = await OneTimeReminder.findOne({_id: oneTimeReminerId});

        if(!targetReminder){

            throw new Error("Reminder Doesnt Exist With This Id");

        }

        const updatedReminder = await OneTimeReminder.findOneAndUpdate({_id: oneTimeReminerId}, {reminder_time: updatedTime}, {new: true});

        if(!updatedReminder){

            throw new Error("Failed To Reschedule The Reminder");

        }

        return updatedReminder;


    } catch (error) {

        console.log(error);

        throw error;
        
    }

}

export default rescheduleOneTimeReminder;