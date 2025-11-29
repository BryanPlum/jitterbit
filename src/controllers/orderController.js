import order from "../models/order.js";

//this static class, defines the HTTP requests actions, for orders
class OrderController {
    static async orderList (req, res){
        try{
            const orderList = await order.find({});
            res.status(200).json(orderList);

        }catch (error){
            res.status(500).json({message: `${error.message} - LIS ALL FAIL`})
        }
    };

    static async orderListById (req, res){
        try{
            const orderId = req.params.orderId;
            const orderFound = await order.findById(orderId);
            res.status(200).json(orderFound);

        }catch (error){
            res.status(500).json({message: `${error.message} - UNIQUE REQ FAIL`})
        }
    };

    static async addOrder (req, res){
        try{
            const newOrder = await order.create(req.body);
            res.status(201).json({ message: "Created!", order: newOrder })
        } catch(error){
            res.status(500).json({message: `${error.message} - ADD FAIL!!`})
        }

    }

    static async updateOrder (req, res){
        try{
            const orderId = req.params.orderId;
            await order.findByIdAndUpdate(orderId, req.body);
            res.status(200).json({message: "Order updated!"});

        }catch (error){
            res.status(500).json({message: `${error.message} - UPDATE REQ FAIL`});
        }
    };

    static async deleteOrder (req, res){
        try{
            const orderId = req.params.orderId;
            await order.findByIdAndDelete(orderId);
            res.status(200).json({message: "Order deleted!"});

        }catch (error){
            res.status(500).json({message: `${error.message} - DELETE REQ FAIL`})
        }
    };
};

export default OrderController;