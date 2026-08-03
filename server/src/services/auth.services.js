import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

import User from "../models/user.schema.js";
import ExpressError from "../utils/ExpressError.js";



async function register(data){
  const {username, email, password} = data;
  const ExistUser = await User.findOne({email});

  if(ExistUser){
    throw new ExpressError(409, "Email id already exist");
  }
  
  const registeredUser = await User.create({username, email, password});

  return {
    "success": true,
    "message": "User registered successfully"
  }
}


async function login(data){
  const {email,password} = data;
  
  const user = await User.findOne({email}).select("+password");
  if(!user){
    throw new ExpressError(404, "User not found");
  }
  
  const checkPassword = await bcrypt.compare(password,user.password);
  if(!checkPassword){
    throw new ExpressError(401, "Invalid Credentials");
  } 

  const jwtToken = await jwt.sign({userId : user._id}, process.env.TOKEN_SECRET, {expiresIn: "1d"});

  return {
    token: jwtToken,
    success: true,
    message: "User login successfully"
  }

}


export {register, login};