import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import connectDb from "./src/config/db.config.js";

import userRoutes from "./src/routes/user.routes.js";
import authRoutes from "./src/routes/auth.routes.js";
import chatRoutes from "./src/routes/chat.routes.js";
import pdfRoutes from "./src/routes/pdf.routes.js";
import dashboardRoutes from "./src/routes/dashboard.routes.js";

const app = express();
const port = process.env.PORT || 4000;

// MIDDLEWARE SETUP
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json())
app.use(express.urlencoded({extended: true}));
app.use(cookieParser(process.env.SIGNED_COOKIE_SECRET));
app.use("/uploads",express.static("src/uploads"))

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
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/chats", chatRoutes);
app.use("/api/v1/pdfs", pdfRoutes);
app.use("/api/v1/dashboard",dashboardRoutes);


app.get("/", (req, res) => {
  return res.json("This is the home route");
});

app.use((err, req, res, next) => {
  console.error("Error Message:", err.message);

  return res.status(err.statusCode || 500).json({
    success: false,
    message: err.message,
  });
});