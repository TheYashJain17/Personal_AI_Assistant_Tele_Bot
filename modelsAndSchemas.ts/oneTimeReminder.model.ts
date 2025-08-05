import { model, Schema } from "mongoose";
import { OneTimeReminder } from "../types/types";

const oneTimeReminder = new Schema<OneTimeReminder>({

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


const OneTimeReminder = model<OneTimeReminder>("onetimereminder", oneTimeReminder);

export default OneTimeReminder;