import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import connectDb from "./src/config/db.config.js";

import authRoutes from "./src/routes/auth.routes.js";
import chatRoutes from "./src/routes/chat.routes.js";
import pdfRoutes from "./src/routes/pdf.routes.js";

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
      console.log(`Server is listing on the port ${port}`);
    });
  })
  .catch((err) => {
    console.log("Database not connected");
    process.exit(1);
  });


// ROUTES REDIRECTING 
// app.use("/api/v1/user", userRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/chats", chatRoutes);
app.use("/api/v1/pdfs", pdfRoutes);



app.get("/", (req, res) => {
  return res.json("This is the home route");
});

app.use((err, req, res, next) => {
  console.error("Error Name:", err.name);
  console.error("Error Message:", err.message);
  console.error("Full Error:", err);

  return res.status(err.status || 500).json({
    success: false,
    message: err.message,
  });
});