import express from "express";
import noteRoute from "./route/noteRoute.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();




const app = express();
const PORT = process.env.PORT || 5001;



app.use(express.json());
app.use(rateLimiter);
app.use(express.urlencoded({extended: true}));


app.use('/api/notes', noteRoute)

connectDB().then(() => {
    app.listen(PORT, ()=> {
    console.log("server started on PORT: " + PORT);
});
});

