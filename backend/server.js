const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const recipeRoutes = require("./routes/recipeRoutes");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/recipeDB")
.then(()=>console.log("MongoDB Connected"));

app.use("/api/auth",authRoutes);
app.use("/api/recipes",recipeRoutes);

app.listen(5000,()=>{
console.log("Server running on port 5000");
});