import express from "express";
import OrderController from "../controllers/orderController.js";

//define the routes for the application
const routes = express.Router();

routes.get("/order/list", OrderController.orderList);
routes.get("/order/:orderId", OrderController.orderListById);
routes.post("/neworder", OrderController.addOrder);

routes.put("/order/:orderId", OrderController.updateOrder);
routes.delete("/order/:orderId", OrderController.deleteOrder);

export default routes;