const mongoose = require("mongoose");

const analysisSchema = new mongoose.Schema(
  {
    userId:{type: mongoose.Schema.Types.ObjectId,ref: "User",required: true,},

    stockId:{type: mongoose.Schema.Types.ObjectId,ref: "Stock",required: true,},

    capexFactor:{type: Number,default: 0.5,},

    fairValue10Cap:{type: Number,required: true,},

    analysisPrice: {type: Number,required: true,},

    percentDifferent: {type: Number,required: true,},

    status: {type: String,enum: ["undervalued", "fair", "overvalued"],
    required: true,},},
  { timestamps: true }
)

const Analysis = mongoose.model("analysis",analysisSchema)
module.exports = Analysis
