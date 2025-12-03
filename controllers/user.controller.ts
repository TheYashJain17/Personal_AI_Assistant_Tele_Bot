import User from "../modelsAndSchemas.ts/user.model";
import { UserSchema } from "../types/types";

export const addUserToDB = async(first_name: string, username: string, tele_id: string): Promise<UserSchema | void> => {

    try {
        
        if(!first_name || !username || !tele_id){

            throw new Error("Please Provide All Data");

        }

        const user: UserSchema = await User.findOneAndUpdate({tele_id} , {$setOnInsert:{first_name, username, tele_id}}, {upsert: true, new: true}) as UserSchema;

        await user.save();

        // console.log("the user getting saved is", user);

        return user;


    } catch (error) {

        console.log(error);
    


    }

}