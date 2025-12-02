import axios from "axios";

import { config } from "dotenv";
import { ClickupResponse, ClickUpTask } from "../types/types";

import path from "path";
import fs from "fs";

config();

const { CLICKUP_API_KEY, CLICKUP_TEAM_ID } = process.env;

export const getClickUpTasks = async (): Promise<ClickupResponse[] | void> => {

    try {

        const allClickUpTasks = await axios.get(`https://api.clickup.com/api/v2/team/${CLICKUP_TEAM_ID}/task`, { headers: { "Authorization": `${CLICKUP_API_KEY}` } });

        const clickupTasksData = allClickUpTasks?.data?.tasks as ClickUpTask[];


        // const filePath = path.join(__dirname, "clickuptask.json");

        // fs.writeFileSync(filePath, JSON.stringify(clickupTasksData, null, 2), "utf-8");

        const formattedData = clickupTasksData?.map((task: ClickUpTask) => {

            // console.log("The assignees we are getting are", task?.date_created);

            const personalisedTasks = task?.assignees?.filter((assginee) => assginee?.username?.toLowerCase().includes("yash"));

            if (personalisedTasks && personalisedTasks?.length > 0) {

                // console.log("The personalised tasks i am getting is", personalisedTasks);

                return {

                    project: task?.project?.name || "No Project Name",
                    taskname: task?.name || "No Task Name",
                    assignees: task.assignees?.map((assignee) => (

                        {

                            assgineeName: assignee?.username,
                            assigneeEmail: assignee?.email

                        }

                    )),
                    creator: task?.creator || "Unknown Creator",
                    createdAt: task?.date_created


                }


            }

            return null;

        }).filter((task) => task !== null)


        // console.log("The formatted data we are getting is", formattedData)


        return formattedData as unknown as ClickupResponse[];


    } catch (error) {

        console.log(error);

        throw error;

    }

}