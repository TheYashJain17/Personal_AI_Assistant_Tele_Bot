import { Context, Scenes } from "telegraf";
import { DeleteRecurringTimeReminderContext } from "../../../types/types";
import { deleteRecurringReminder } from "../../../controllers/recurringReminder.controller";

const deleteRecurringReminderWizard = new Scenes.WizardScene<DeleteRecurringTimeReminderContext>(

    "deleteRecurringTimeReminder-wizard",

    async(ctx: DeleteRecurringTimeReminderContext) => {

        ctx.reply("Sir,Please Provide The Reminder Message Of The Reminder You Want To Delete");

        ctx.wizard.next();

    },
    async(ctx: any) => {

        console.log("The text i am getting to delete recurring reminder is", ctx.message!.text);

        ctx.wizard.state.reminder_message = ctx.message!.text;

        const {reminder_message} = ctx.wizard.state;

        const response = await deleteRecurringReminder(reminder_message);

        if(response !== 1){

            ctx.reply("Sorry Sir, I Am Not Able To Delete The Reminder")

        }

        ctx.reply("Sir,Reminder has been deleted successfully");

        return ctx.scene.leave();

    }

)

export default deleteRecurringReminderWizard;