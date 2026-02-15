const express = require('express');
const app = express();
const authRoutes = require('./routes/auth');
const port = 2000;
const cors = require('cors');
const mongoose = require("mongoose");
const cookieParser = require('cookie-parser');
require('dotenv').config();


app.use(cors(
    {
        origin: 'http://localhost:5173',
        credentials: true,
    }
));
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());
mongoose.connect(process.env.MONGODB_URL).then(() => {
    console.log("MongoDB Connected");
}).catch(err => console.log(err));

app.get("/", (req, res) => {
    return res.json({
        message: "Server is running"
    })
})

app.use("/auth", authRoutes)

app.listen(port, () => console.log(`Server running on port: ${port}`));
