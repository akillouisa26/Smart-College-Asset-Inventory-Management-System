<<<<<<< HEAD
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const assetRoutes = require('./routes/assetRoutes');
=======
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const dashboardRoutes = require("./routes/dashboardRoutes");
>>>>>>> e72fea7d87791ca1b526cfd38f3873be71d0e35b

const app = express();

app.use(cors());
app.use(express.json());

<<<<<<< HEAD
mongoose.connect('mongodb://127.0.0.1:27017/inventoryDB')
.then(() => console.log('MongoDB Connected'))
.catch((err) => console.log(err));

app.use('/api/assets', assetRoutes);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
=======
connectDB();

app.use("/api/dashboard", dashboardRoutes);

app.get("/", (req, res) => {
  res.send("IMS Backend Running...");
});

app.listen(process.env.PORT || 5000, () => {
  console.log("Server running on port 5000");
>>>>>>> e72fea7d87791ca1b526cfd38f3873be71d0e35b
});