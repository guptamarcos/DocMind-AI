import express from "express";

const app = express();
const port = 8080;

app.get("/", (req,res)=>{
  return res.json("This is the home route");
})

app.listen(port,()=>{
  console.log("Server is listing on the port 8080")
})