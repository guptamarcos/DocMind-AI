import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import connectDb from "./src/config/db.config.js";
import userRoutes from "./src/routes/auth.routes.js";

const app = express();
const port = process.env.PORT || 4000;

// MIDDLEWARE SETUP
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json())
app.use(express.urlencoded({extended: true}));
app.use(cookieParser(process.env.SIGNED_COOKIE_SECRET));

// DATABASE CONNECTION
connectDb()
  .then((res) => {
    console.log("Database connected successfully");
    app.listen(port, () => {
      console.log("Server is listing on the port 8080");
    });
  })
  .catch((err) => {
    console.log("Database not connected");
    process.exit(1);
  });


// ROUTES REDIRECTING 
app.use("/api/v1/auth", userRoutes);


app.get("/", (req, res) => {
  return res.json("This is the home route");
});
