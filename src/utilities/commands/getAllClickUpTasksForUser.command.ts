import { Context, Telegraf } from "telegraf";
import { getClickUpTasks } from "../../../controllers/clickupTasks.controller";

const getAllClickUpTasksForUser = async (ctx: Context): Promise<void> => {
// const getAllClickUpTasksForUser = async (bot: Telegraf, userId: number): Promise<void> => {

    try {

        // if(!userId) return;

        const allClickupTasks = await getClickUpTasks();

        if (!allClickupTasks) {

            await ctx.reply("There are no click up tasks for you");
            // await bot.telegram.sendMessage(userId, "There are no click up tasks for you");
            return;

        }

        const sortedTasks = [...allClickupTasks].sort((a, b) => {

            return +b.createdAt - +a.createdAt;

        })

        const tasks = sortedTasks?.slice(0, sortedTasks?.length - 5);

        // console.log("Created at", allClickupTasks?.map((task) => task?.createdAt))

        // await ctx.reply(`ClickUp Taks\n\n${allClickupTasks?.map((task) => `ProjectName ${task?.project}\nTaskName: ${task?.taskname}\nCreator: ${task?.creator} AssignedTo: ${task?.assignees?.map((assginedTo) => `Name: ${assginedTo?.assgineeName}\n Email: ${assginedTo?.assigneeEmail}`).join("\n")}` )}`)
        // await ctx.reply(`ClickUp Taks\n\n${allClickupTasks?.map((task) => `ProjectName ${task?.project}\nTaskName: ${task?.taskname}\nCreator: ${task?.creator}`).filter(Boolean).join("\n")}`)
        const message = `📝 *Your ClickUp Tasks (Newest First):*\n\n${tasks
            .map((task) => {
                const createdAt = new Date(Number(task.createdAt));

                const assigneesStr = task.assignees
                    ?.map((a) => `    ${a.assgineeName} (${a.assigneeEmail})`)
                    .join("\n");

                return (
                    `📁 Project: ${task.project}
🧾 Task: ${task.taskname}
👨‍💼 Creator: ${typeof task.creator === "object" ? task.creator.username : task.creator}
${assigneesStr ? `👥 Assigned To:\n ${assigneesStr}` : ""}
📅 Created: ${createdAt.toDateString()} at ${createdAt.toLocaleTimeString()}`
                );
            })
            .join("\n\n\n\n")}`;


            await ctx?.reply(message)
            // await bot.telegram.sendMessage(userId, message)

    } catch (error) {

        console.log(error);

    }

}


export default getAllClickUpTasksForUser;