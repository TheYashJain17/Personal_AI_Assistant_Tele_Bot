import { Context, Scenes } from "telegraf";
import { DeleteOneTimeReminderContext } from "../../../types/types";
import { deleteOneTimeReminder } from "../../../controllers/onetimeReminder.controller";

const deleteOneTimeReminderWizard = new Scenes.WizardScene<DeleteOneTimeReminderContext>(

    "deleteOneTimeReminder-wizard",

    async(ctx: DeleteOneTimeReminderContext) => {

        ctx?.reply("Sir,Please Provide The Reminder Message Of Reminder You Want To Delete");

        return ctx.wizard.next();

    },

    async(ctx: any) => {

        console.log("The text i am getting is", ctx.message!.text);

        ctx.wizard.state.reminder_message = ctx.message!.text;

        const {reminder_message} = ctx.wizard.state;

        const response = await deleteOneTimeReminder(reminder_message);

        if(response !== 1){

            ctx?.reply("Sorry Sir, I Am Not Able To Delete The Reminder");
            return;


        }else{

            ctx.reply("Sir,Reminder has been deleted successfully");
            return ctx.scene.leave();

        }

            
        
        

    }

)

export default deleteOneTimeReminderWizard;