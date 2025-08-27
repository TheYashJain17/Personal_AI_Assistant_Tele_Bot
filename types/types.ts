import mongoose, {Document} from "mongoose";
import { Scenes } from "telegraf";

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
    oneTimeReminders?: mongoose.Types.ObjectId[],
    recurringReminders?: mongoose.Types.ObjectId[], 


}

export interface OneTimeReminderSchema extends Document{

    tele_id: string;
    reminder_message: string;
    reminder_time: string;
    is_notified: boolean;

}


export interface RecurringReminderSchema extends Document{

    tele_id: string;
    reminder_message: string;
    reminder_time: string;

}


interface CreateOneTimeReminder extends Scenes.WizardSessionData{

    command: string;

} 

interface CreateRecurringReminder extends Scenes.WizardSessionData{

    command: string;

}

interface DeleteOneTimeReminder extends Scenes.WizardSessionData{

    reminder_message: string

}
interface DeleteRecurringTimeReminder extends Scenes.WizardSessionData{

    reminder_message: string

}


export interface CreateOneTimeReminderContext extends Scenes.WizardContext<CreateOneTimeReminder>{};

export interface CreateRecurringReminderContext extends Scenes.WizardContext<CreateRecurringReminder>{}

export interface DeleteOneTimeReminderContext extends Scenes.WizardContext<DeleteOneTimeReminder>{}
export interface DeleteRecurringTimeReminderContext extends Scenes.WizardContext<DeleteRecurringTimeReminder>{}