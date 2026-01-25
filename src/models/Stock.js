const mongoose = require("mongoose")
const stockSchema = new mongoose.Schema(
  {
    symbol: { type: String, unique: true },
    name: String,
    exchange: String,
    currentPrice: Number,
    operatingCashFlow: Number,
    capitalExpenditure: Number,
    sharesOutstanding: Number,
  },
  { timestamps: true }
)

const Stock = mongoose.model("Stock",stockSchema)
module.exports = Stock
