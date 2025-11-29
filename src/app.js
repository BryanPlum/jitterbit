import express from "express";
import dbConnect from "./config/dbConnect.js";
import routes from "./routes/index.js";

//db connection establish
const connection = await dbConnect();
connection.on("error", (erro)=>{
    console.error("Connection error: ", erro);
});

connection.once("open", () =>{
    console.log("Connection success")
})

//defining routes
const app = express();
routes(app);

export default app;