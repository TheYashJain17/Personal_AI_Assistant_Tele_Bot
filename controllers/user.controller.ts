import User from "../modelsAndSchemas.ts/user.model";
import { UserSchema } from "../types/types";

export const addUserToDB = async(first_name: string, username: string, tele_id: string): Promise<UserSchema | void> => {

    try {
        
        if(!first_name || !username || !tele_id){

            throw new Error("Please Provide All Data");

        }

        const user: UserSchema = await User.create({first_name, username,tele_id}) as UserSchema;

        await user.save();

        if(!user){

            throw new Error("Failed To Add User To DB");

        }

        return user;


    } catch (error) {

        console.log(error);
    


    }

}