import express from "express";
import rateLimit from "express-rate-limit";


const app = express();

const limit = rateLimit({
    windowMs: 60 * 1000,
    max: 5,
    message: "Too many requests from this IP, please try again after a minute"
});



app.get("/", limit, (req, res) => {
    res.send("Hello World");
});

app.listen(3000, () => {
    console.log("Server is running 3000");
});

