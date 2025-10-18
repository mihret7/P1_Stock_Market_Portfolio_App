import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import bodyParser from "body-parser"

import dotenv from "dotenv";
dotenv.config();

const app = express()

const PORT = process.env.PORT || 5000

// middlewares
app.use(cors())

app.use(bodyParser.json())




mongoose.connect(process.env.MongoDB_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})

// schema
const stockSchema = new mongoose.Schema({
    company: String,
    description: String,
    initial_price: Number,
    price_2002: Number,
    price_2007: Number,
    symbol: String
})


const Stock = mongoose.model("Stock", stockSchema);

// api endpoint

app.get("/api/stocks", async(req, res)=>{
    try {
        const stocks = await Stock.find();
        res.json(stocks)
    } catch (error){
        console.log(error);
        res.status(500).json({error: "Internal Server Error"})
    }
})

app.post("/api/watchlist", async(req, res)=>{
    try{
        const {
            company,
            description,
            initial_price,
            price_2002,
            price_2007,
            symbol
        } = req.body;

        const stock = new Stock({
            company,
            description,
            initial_price,
            price_2002,
            price_2007,
            symbol
        });
        await stock.save();
        res.json({message: "Stock added to watchlist successfully"});
    } catch (error){
        console.log(error);
        res.status(500).json({error: "Internal Server Error"})
    }
})


app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})
