import nodeCron from "node-cron";
import { Context, Telegraf } from "telegraf";
import * as chrono from "chrono-node";
import compromise from "compromise";

const extractRecurrenceTimeSchedule = (text: string): string | null => {
  const minutesMatch = text.match(/(?:after\s+)?every\s+(\d+)\s*(min|minute|minutes)/i);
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



export const createRecurringReminder = async (bot: Telegraf, ctx: Context): Promise<void> => {

  try {

    ctx?.reply("Please Provide Subject And Recurring Time");

    bot.on("text", (integratedCtx: Context) => {

      const text: string = integratedCtx.text as string;
      console.log("The text i am recieving for recurring schedule is", text);

      const schedule = extractRecurrenceTimeSchedule(text);
      const parsedText = extractTextFromSchedule(text);
      console.log("The schedule we are getting is", schedule);

      if (!schedule) {

        integratedCtx?.reply("Please Provide Valid Recurrence Time");
        return;

      }

      if(!parsedText){

        integratedCtx?.reply("Please Provide Valid Reminder Text");
        return;

      }

      integratedCtx?.reply("Okay Sir I Have Scheduled Your Reminder");

      nodeCron.schedule(schedule, () => {

        integratedCtx?.reply(`Sir Its Reminder For: ${parsedText}`);
        
      })

    })


  } catch (error) {

    console.log(error);

  }


}