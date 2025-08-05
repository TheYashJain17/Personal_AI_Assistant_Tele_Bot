import {Document} from "mongoose";

export enum Role{

    USER = "User",
    AI = "Ai",
}

export interface UserSchema extends Document{

    first_name: string;
    username: string;
    tele_id: string;
    is_bot: boolean;
    role: Role;


}