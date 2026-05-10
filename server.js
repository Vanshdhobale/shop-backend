const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

const Order = mongoose.model("Order", {
  name: String,
  phone: String,
  address: String,
  products: Array,
  total: Number,
  status: { type: String, default: "Pending" }
});

app.get("/", (req,res)=>{
  res.send("Backend Running");
});

app.post("/api/orders", async (req,res)=>{
  const order = await Order.create(req.body);
  res.json(order);
});

app.get("/api/orders", async (req,res)=>{
  const orders = await Order.find();
  res.json(orders);
});

app.put("/api/orders/:id", async (req,res)=>{
  await Order.findByIdAndUpdate(req.params.id, req.body);
  res.send("Updated");
});

app.listen(5000, ()=> console.log("Server running on 5000"));