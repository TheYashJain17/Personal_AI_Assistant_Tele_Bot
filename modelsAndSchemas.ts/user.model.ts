import mongoose, { model, Schema } from "mongoose";
import { Role, UserSchema } from "../types/types";


const userSchema = new Schema<UserSchema>({

    first_name: {

        type: String,
        required: [true, "Please Provide Your Name"],
        minlength: [3, "Please Provide A Valid Name"],
    },
    username: {

        type: String,
        required: [true, "Please Provide Username"],
        minlength: [3, "Please Provide a Valid User Name"],
        unique: true,

    },

    tele_id:{

        type: String,
        required: [true, "Please Provid tele id"],

    },
    is_bot: Boolean,
    role: {

        type: String,
        enum: Object.values(Role),
        default: Role.USER
    },
    oneTimeReminders: [{

        type: Schema.Types.ObjectId,
        ref: "OneTimeReminder",

    }],
    recurringReminders: [{

        type: Schema.Types.ObjectId,
        ref: "RecurringReminder",

    }]

}, {timestamps: true});



const User = model<UserSchema>("user", userSchema);

export default User;