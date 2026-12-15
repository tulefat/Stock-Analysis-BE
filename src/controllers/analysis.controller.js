const mongoose = require("mongoose")
const Stock = require("../models/Stock")
const Analysis = require("../models/Analysis")

// 10-cap valuation: owner earnings per share x 10, compared with the market price.
// Returns null when the stock is missing the data the formula needs.
const computeValuation = (stock, capexFactor) => {
  const price = Number(stock.price)
  const operatingCashFlow = Number(stock.operatingCashFlow)
  const capitalExpenditure = Number(stock.capitalExpenditure)
  const outstandingShares = Number(stock.outstandingShares)

  const usable =
    Number.isFinite(price) && price > 0 &&
    Number.isFinite(operatingCashFlow) &&
    Number.isFinite(capitalExpenditure) &&
    Number.isFinite(outstandingShares) && outstandingShares > 0
  if (!usable) return null

  const ownerEarnings = operatingCashFlow - capexFactor * Math.abs(capitalExpenditure)
  const fairValue10Cap = (ownerEarnings / outstandingShares) * 10
  const percentDifferent = ((fairValue10Cap - price) / price) * 100

  let status = "fair"
  if (percentDifferent > 30) status = "undervalued"
  if (percentDifferent < -30) status = "overvalued"

  return { fairValue10Cap, analysisPrice: price, percentDifferent, status }
}

const readCapexFactor = (value) => {
  if (value == null || value === "") return 0.5
  const factor = Number(value)
  return Number.isFinite(factor) && factor >= 0 ? factor : null
}

const MISSING_DATA_MSG =
  "This stock is missing price, cash flow or share count data, so it can't be valued yet"

exports.analysis_create_post = async (req,res) => {
  const userId = req.user.id
  const stockId = req.body.stockId

  const capexFactor = readCapexFactor(req.body.capexFactor)
  if (capexFactor === null)
    return res.status(400).send({ status: "Error", msg: "Capex factor must be a number of 0 or more" })

  if (!mongoose.isValidObjectId(stockId))
    return res.status(400).send({ status: "Error", msg: "A valid stockId is required" })

  const stock = await Stock.findById(stockId)
  if (!stock) return res.status(404).send({ status: "Error", msg: "Stock not found" })

  const result = computeValuation(stock, capexFactor)
  if (!result) return res.status(422).send({ status: "Error", msg: MISSING_DATA_MSG })

  const analysis = await Analysis.create({ userId, stockId, capexFactor, ...result })
  res.status(200).send(analysis)
}

exports.analysis_list_get = async (req, res) => {
  const userId = req.user.id
  const analysis = await Analysis.find({userId})
  res.status(200).send(analysis)
}

exports.analysis_update_put = async (req,res) => {
  const userId = req.user.id
  const analysisId = req.params.analysisId

  const capexFactor = readCapexFactor(req.body.capexFactor)
  if (capexFactor === null)
    return res.status(400).send({ status: "Error", msg: "Capex factor must be a number of 0 or more" })

  if (!mongoose.isValidObjectId(analysisId))
    return res.status(404).send({ status: "Error", msg: "Analysis not found" })

  // Only find the analysis if it belongs to the signed-in user
  const analysis = await Analysis.findOne({ _id: analysisId, userId })
  if (!analysis) return res.status(404).send({ status: "Error", msg: "Analysis not found" })

  const stock = await Stock.findById(analysis.stockId)
  if (!stock) return res.status(404).send({ status: "Error", msg: "Stock not found" })

  const result = computeValuation(stock, capexFactor)
  if (!result) return res.status(422).send({ status: "Error", msg: MISSING_DATA_MSG })

  analysis.capexFactor = capexFactor
  Object.assign(analysis, result)

  await analysis.save()
  res.status(200).send(analysis)
}

exports.computeValuation = computeValuation
