import { Context } from "telegraf";
import { getClickUpTasks } from "../../../controllers/clickupTasks.controller";

const getAllClickUpTasksForUser = async (ctx: Context): Promise<void> => {

    try {

        const allClickupTasks = await getClickUpTasks();

        if (!allClickupTasks) {

            await ctx.reply("There are no click up tasks for you");
            return;

        }

        // await ctx.reply(`ClickUp Taks\n\n${allClickupTasks?.map((task) => `ProjectName ${task?.project}\nTaskName: ${task?.taskname}\nCreator: ${task?.creator} AssignedTo: ${task?.assignees?.map((assginedTo) => `Name: ${assginedTo?.assgineeName}\n Email: ${assginedTo?.assigneeEmail}`).join("\n")}` )}`)
        // await ctx.reply(`ClickUp Taks\n\n${allClickupTasks?.map((task) => `ProjectName ${task?.project}\nTaskName: ${task?.taskname}\nCreator: ${task?.creator}`).filter(Boolean).join("\n")}`)

        await ctx.reply(
            `📝 ClickUp Tasks Assigned to You:\n\n${allClickupTasks
                .map((task) => {
                    const assigneesStr = task.assignees
                        ?.map((a) => `👤 ${a.assgineeName} (${a.assigneeEmail})`)
                        .join("\n");

                    return `📁 Project: ${task.project}
🧾 Task: ${task.taskname}
👨‍💼 Creator: ${typeof task.creator === 'object' ? task.creator.username : task.creator}
${assigneesStr ? `👥 Assigned To:\n${assigneesStr}` : ""}`;
                })
                .join("\n\n\n\n")}`
        );




    } catch (error) {

        console.log(error);

    }

}


export default getAllClickUpTasksForUser;