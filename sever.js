const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors"); 
require("dotenv").config();

const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(cors());

// Middleware
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI|| "mongodb://jangraparas001_db_user:paras80116@ac-nrai9pr-shard-00-00.txtcd7u.mongodb.net:27017,ac-nrai9pr-shard-00-01.txtcd7u.mongodb.net:27017,ac-nrai9pr-shard-00-02.txtcd7u.mongodb.net:27017/test?ssl=true&replicaSet=atlas-n6zbi7-shard-0&authSource=admin&retryWrites=true&w=majority"
)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("MongoDB Connection Error:", err));

// Basic Routes
app.get("/", (req, res) => {
  res.send("Hello from Express Server");
});

app.get("/about", (req, res) => {
  res.send("This is About Page");
});

// Use Routes
app.use("/api", userRoutes);

// Server Start
const port = process.env.PORT ;

app.listen(port, () => {
  console.log(`Express server running on port ${port}`);
});