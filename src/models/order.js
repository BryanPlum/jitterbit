import mongoose, { mongo } from "mongoose";

const itemSchema = new mongoose.Schema({
  productId: { type: Number, required: true },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true }
}, { _id: false }); // to not auto create an ID for items

const orderSchema = new mongoose.Schema({
    orderId: { type: String, required: true },
    value: { type: Number, required: true },
    creationDate: { type: Date, default: Date.now },
    items: { type: [itemSchema], required: true }
}, {versionKey: false});

const order = mongoose.model("order", orderSchema);

export default order;