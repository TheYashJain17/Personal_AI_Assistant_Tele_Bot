import mongoose, { Document } from "mongoose";
import { Scenes } from "telegraf";

export enum Role {

  USER = "User",
  AI = "Ai",
}

export interface UserSchema extends Document {

  first_name: string;
  username: string;
  tele_id: string;
  is_bot: boolean;
  role: Role;
  oneTimeReminders?: mongoose.Types.ObjectId[],
  recurringReminders?: mongoose.Types.ObjectId[],


}

export interface OneTimeReminderSchema extends Document {

  tele_id: string;
  reminder_message: string;
  reminder_time: string;
  is_notified: boolean;

}


export interface RecurringReminderSchema extends Document {

  tele_id: string;
  reminder_message: string;
  reminder_time: string;

}


interface CreateOneTimeReminder extends Scenes.WizardSessionData {

  command: string;

}

interface CreateRecurringReminder extends Scenes.WizardSessionData {

  command: string;

}

interface DeleteOneTimeReminder extends Scenes.WizardSessionData {

  reminder_message: string

}
interface DeleteRecurringTimeReminder extends Scenes.WizardSessionData {

  reminder_message: string

}

interface RescheduleReminder extends Scenes.WizardSessionData{

    reschedule_time: string;

}


export interface ClickUpUser {
  id: number;
  username: string;
  email: string;
}

export interface ClickUpAssignee extends ClickUpUser {
  color: string | null;
  initials: string;
  profilePicture: string | null;
}

export interface ClickUpProject {
  id: string;
  name: string;
}

export interface ClickUpTask {
  id: string;
  name: string;
  creator: ClickUpUser;
  assignees: ClickUpAssignee[];
  project: ClickUpProject;
  list: {
    id: string;
    name: string;
  };
  url: string;
  date_created:string
}

export interface ClickupResponse {

  project: ClickUpProject;
  taskname: string;
  assignees: {
    assgineeName: string;
    assigneeEmail: string;
  }[];
  creator: ClickUpUser;
  createdAt:string;

}



export interface CreateOneTimeReminderContext extends Scenes.WizardContext<CreateOneTimeReminder> { };

export interface CreateRecurringReminderContext extends Scenes.WizardContext<CreateRecurringReminder> { }

export interface DeleteOneTimeReminderContext extends Scenes.WizardContext<DeleteOneTimeReminder> { }
export interface DeleteRecurringTimeReminderContext extends Scenes.WizardContext<DeleteRecurringTimeReminder> { }
export interface RescheduleReminderContext extends Scenes.WizardContext<RescheduleReminder> { }