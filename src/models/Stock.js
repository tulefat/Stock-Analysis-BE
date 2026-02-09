const mongoose = require("mongoose")
const stockSchema = new mongoose.Schema(
  {
    symbol: { type: String, unique: true },
    name: String,
    exchange: String,


    website: String,
    description: String,
    sector: String,
    image: String,

    price: Number,
    operatingCashFlow: Number,
    capitalExpenditure: Number,
    outstandingShares: Number,
  },
  { timestamps: true }
)

const Stock = mongoose.model("Stock",stockSchema)
module.exports = Stock
