import express from "express";
import order from "./orderRoutes.js";

//define the main route of the application
const routes = (app) =>{
    app.route("/").get((req,res) =>res.status(200).send("Success List"));
    app.use(express.json(), order)
};

export default routes;