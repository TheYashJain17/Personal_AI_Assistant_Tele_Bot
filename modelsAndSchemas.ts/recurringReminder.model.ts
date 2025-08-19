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


const RecurringReminder = model<RecurringReminderSchema>("RecurringReminder", recurringReminder); //the name we passed inside the model as parameter will be used in the ref thing in the user model not the variable inside which we are storing the model , kindly remember this

export default RecurringReminder;