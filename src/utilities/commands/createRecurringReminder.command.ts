import nodeCron from "node-cron";
import { Context, Scenes, Telegraf } from "telegraf";
import * as chrono from "chrono-node";
import compromise from "compromise";
import { CreateRecurringReminderContext } from "../../../types/types";
import { addRecurringReminderToDB } from "../../../controllers/recurringReminder.controller";

const extractRecurrenceTimeSchedule = (text: string): string | null => {
  const minutesMatch = text?.toLowerCase().match(/(?:after\s+)?every\s+(\d+)\s*(min|minute|minutes)/i);
  if (minutesMatch) {
    const mins = minutesMatch[1];
    return `*/${mins} * * * *`;
  }

  const hoursMatch = text.match(/(?:after\s+)?every\s+(\d+)\s*(hour|hours)/i);
  if (hoursMatch) {
    const hours = hoursMatch[1];
    return `0 */${hours} * * *`;
  }

  const dailyMatch = text.match(/daily at (\d{1,2})(am|pm)/i);
  if (dailyMatch) {
    let hour = parseInt(dailyMatch[1]);
    const ampm = dailyMatch[2].toLowerCase();
    if (ampm === "pm" && hour < 12) hour += 12;
    return `0 ${hour} * * *`;
  }

  return null;
}


const extractTextFromSchedule = (text: string): string | null => {

  try {

    const doc = compromise(text?.toLowerCase());

     let cleaned = doc.text()
    .replace(/remind me/gi, '')
    .replace(/add a reminder/gi, '')
    .replace(/set a reminder/gi, '')
    .replace(/create a reminder/gi, '')
    .replace(/to /gi, '')
    .replace(/about /gi, '')
    .replace(/after every \d+\s*(minutes?|minute|min|hours?|hour)/gi, '')
    .replace(/every \d+\s*(minutes?|minute|min|hours?|hour)/gi, '')
    .replace(/daily at \d{1,2}(am|pm)/gi, '')
    .trim();

    if (!cleaned || cleaned.length < 3) return null;

    return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
  
} catch (error) {

  console.log(error);

  return null;

}

}



// const createRecurringReminder = async (ctx: Context): Promise<void> => {

//   try {

//     ctx?.reply("Please Provide Subject And Recurring Time");

//       const text: string = ctx.text as string;
//       console.log("The text i am recieving for recurring schedule is", text);

//       const schedule = extractRecurrenceTimeSchedule(text);
//       const parsedText = extractTextFromSchedule(text);
//       console.log("The schedule we are getting is", schedule);

//       if (!schedule) {

//         ctx?.reply("Please Provide Valid Recurrence Time");
//         return;

//       }

//       if(!parsedText){

//         ctx?.reply("Please Provide Valid Reminder Text");
//         return;

//       }

//       ctx?.reply("Okay Sir I Have Scheduled Your Reminder");

//       nodeCron.schedule(schedule, () => {

//         ctx?.reply(`Sir Its Reminder For: ${parsedText}`);
        
//       })

//           return;





//   } catch (error) {

//     console.log(error);

//   }


// }


const createRecurringReminderWizard = new Scenes.WizardScene<CreateRecurringReminderContext>(

  "createrecurringreminder-wizard",

  async(ctx:CreateRecurringReminderContext) => {

    ctx?.reply("Sir, Please Provide Time and Subject For Reminder");
    return ctx.wizard.next();

  },

  async(ctx: any) => {

    console.log("the text i am getting is", ctx.message!.text)

    ctx.wizard.state.command = ctx.message!.text;

    const {command} = ctx.wizard.state;

    console.log("the text we are getting in recurring reminder is", command);

    const extractedText = extractTextFromSchedule(command);
    const extractedTime = extractRecurrenceTimeSchedule(command);

    if(!extractedText){

        ctx.reply("Sir, Reminder Text Is Missing");
        return;

    }

    if(!extractedTime){

      ctx.reply("Sir, Reminder Time Is Missing");
      return;

    }

    
    const addedRecurringReminder = await addRecurringReminderToDB(ctx.from?.id?.toString() as string, extractedText, extractedTime);
    
    console.log("The added recurring reminder is", addedRecurringReminder);

    if(!addedRecurringReminder){
      
      ctx.reply("Failed To Schedule Your Recurring Reminder");
      return;
      
    }

    ctx?.reply("Okay Sir I Have Scheduled Your Reminder");

    nodeCron.schedule(extractedTime, () => {

      ctx?.reply(`Sir Its Reminder For ${extractedText}`);


    })

    return ctx.scene.leave();

  }


)


export default createRecurringReminderWizard;