const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.get("/api/students/test",
    (req, res)=> {res.send("API Test Successful!");
    });
app.use("/api/students",require("./routes/studentsRoutes"));

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");
    })
    .catch((error) => {
        console.log("MongoDB Connection Failed:", error.message);
    });

app.get("/", (req, res) => {
    res.send("Smart Student Management API is running!");
});
app.get("/api/students/test",(req,res)=> {
    res.send("API Test Successfully!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});