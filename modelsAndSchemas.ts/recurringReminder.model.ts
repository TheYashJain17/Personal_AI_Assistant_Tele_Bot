import { model, Schema } from "mongoose";
import { RecurringReminderSchema } from "../types/types";

const recurringReminder = new Schema<RecurringReminderSchema>({


    tele_id: {

        type: String,
        required: [true, "Please Provide Tele Id"],

    },
    reminder_message:{

        type: String,
        required: [true, "Please Provide Reminder Message"],
        minlength: [7,"Please Provide A Valid Reminder Message"],

    },
    reminder_time:{

        type: String,
        required: [true, "Please Provide Reminder Time"],
        
    }

}, {timestamps: true});


const RecurringReminder = model<RecurringReminderSchema>("recurringreminder", recurringReminder);

export default RecurringReminder;