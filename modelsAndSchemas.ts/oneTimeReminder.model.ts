import { model, Schema } from "mongoose";
import { OneTimeReminderSchema } from "../types/types";

const oneTimeReminder = new Schema<OneTimeReminderSchema>({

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
        
    },
    is_notified: {

        type: Boolean,
        default: false,

    }

}, {timestamps: true});


const OneTimeReminder = model<OneTimeReminderSchema>("OneTimeReminder", oneTimeReminder);//the name we passed inside the model as parameter will be used in the ref thing in the user model not the variable inside which we are storing the model , kindly remember this

export default OneTimeReminder;