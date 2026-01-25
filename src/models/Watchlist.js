const mongoose = require("mongoose");

const watchlistSchema = new mongoose.Schema(
  {
    userId: {type: mongoose.Schema.Types.ObjectId,required: true,ref: "User"},

  stockId: {type: mongoose.Schema.Types.ObjectId,required: true,ref: "Stock",},

  decision: {type: String,
  enum: ["Buy", "Watch", "Sell"],required: true}},
{ timestamps: true }
)

const Watchlist = mongoose.model("Watchlist", watchlistSchema);

module.exports = Watchlist;
