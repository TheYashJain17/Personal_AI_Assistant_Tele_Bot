import {Document} from "mongoose";

export enum Role{

    USER = "User",
    AI = "Ai",
}

export interface UserSchema extends Document{

    first_name: string;
    username: string;
    tele_id: string;
    is_bot: boolean;
    role: Role;


}

export interface OneTimeReminderSchema extends Document{

    tele_id: string;
    reminder_message: string;
    reminder_time: string;

}


export interface RecurringReminderSchema extends Document{

    tele_id: string;
    reminder_message: string;
    reminder_time: string;

}