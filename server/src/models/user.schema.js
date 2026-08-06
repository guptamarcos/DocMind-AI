import mongoose from "mongoose";
import validator from "validator";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    trim: true,
    minLength: [3, "Name must be at least 3 characters"],
    maxLength: [50, "Name cannot exceed 50 characters"],
  },

  email: {
    type: String,
    required: [true, "Email is required"],
    trim: true,
    lowercase: true,
    unique: true,
    validate: {
      validator: validator.isEmail,
      message: "Invalid email address",
    },
  },

  password: {
    type: String,
    required: true,
    minlength: [5, "Password must be at least 5 characters"],
    match: [
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{5,}$/,
      "Password must contain uppercase, lowercase, number, special character and be at least 5 characters long",
    ],
    select: false,
  },

  bio: {
    type: String,
    default: "",
    trim: true,
    maxLength: [500, "Bio cannot exceed 500 characters"],
  },

  profileImage: {
    url: {
      type: String,
      default: "",
    },
    filename: {
      type: String,
      default: "",
    },
  },
},{timestamps: true});


// MONGOOSE MIDDLEWARE FOR HASHING PASSWORD BEFORE SAVING IT IN DB
userSchema.pre("save",async function (){
  if(!this.isModified("password") || !this.password){
    return;
  }
  this.password = await bcrypt.hash(this.password,10);
});

const User = mongoose.model("User",userSchema);

export default User;
