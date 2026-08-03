import mongoose from "mongoose";
import dotenv from "dotenv"
import ExpressError from "../utils/ExpressError.js";

dotenv.config();

if(!process.env.MONGO_DB_URL){
  console.log("DATABASE URL not exist in .env file")
  process.exit(1);
}

async function connectDb(){
  try{
    await mongoose.connect(process.env.MONGO_DB_URL)
  }catch(err){
    console.log("Error in the db.config file \n\n" , err);
    throw new ExpressError(500, "Internal server error");
  }
};

export default connectDb;