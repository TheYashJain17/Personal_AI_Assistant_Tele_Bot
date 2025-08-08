import {config} from "dotenv";
import mongoose from "mongoose";

config();

const {MONGO_URI: mongoUri, MONGO_INITDB_ROOT_USERNAME: userName, MONGO_INITDB_ROOT_PASSWORD: password} = process.env;

if(!mongoUri || !userName || !password){

    throw new Error("Please Provide All Details For Mongo Connection");

}

const connectionString: string = mongoUri ?? "";



const connectToDB = (): void => {


    mongoose.connect(connectionString?.replace("<password>", password), {
        
        dbName: "AI-Assistant",
        
    })
    
    .then(() => console.log("MongoDB Connected Successfully"))
    .catch(() => console.log("Failed To Connect With MongoDb"))
}

export default connectToDB;