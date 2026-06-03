const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const assetRoutes = require("./routes/assetRoutes");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/inventoryDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.use("/api/assets", assetRoutes);

app.get("/", (req, res) => {
  res.send("Asset Management Backend Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});