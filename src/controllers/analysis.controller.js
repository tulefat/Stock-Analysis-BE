const Stock = require("../models/Stock")
const Analysis = require("../models/Analysis")

exports.analysis_create_post = async (req,res) => {
  const userId= req.body.userId
  const stockId = req.body.stockId
  let capexFactor = req.body.capexFactor
  if (capexFactor == null) capexFactor = 0.5
  capexFactor = Number(capexFactor)


  const stock = await Stock.findById(stockId)

  const ownerEarnings = Number(stock.operatingCashFlow) - capexFactor * Math.abs(Number(stock.capitalExpenditure))

  const fairValue10Cap = (ownerEarnings/Number(stock.outstandingShares)) * 10

  const percentDifferent = ((fairValue10Cap - Number(stock.price))/Number(stock.price)) * 100

  let status = "fair"
  if (percentDifferent > 10) status = "undervalued"
  if (percentDifferent < -10) status = "overvalued"

  const analysis = await Analysis.create({
    userId,
    stockId,
    capexFactor,
    fairValue10Cap,
    analysisPrice: Number(stock.price),
    percentDifferent,
    status
    })
      res.status(200).send(analysis)
  }

exports.analysis_list_get = async (req, res) => {
  const userId = req.params.userId
  const analysis = await Analysis.find({userId})
  res.status(200).send(analysis)
}

exports.analysis_update_put = async(req,res) => {
  const userId = req.body.userId
  const analysisId = req.params.analysisId
 let capexFactor = req.body.capexFactor
  if (capexFactor == null) capexFactor = 0.5
  capexFactor = Number(capexFactor)

  const analysis = await Analysis.findById(analysisId)
  const stock = await Stock.findById(analysis.stockId)

  const ownerEarnings = Number(stock.operatingCashFlow) - capexFactor * Math.abs(Number(stock.capitalExpenditure))

  const fairValue10Cap = (ownerEarnings/Number(stock.outstandingShares)) * 10

  const percentDifferent = ((fairValue10Cap - Number(stock.price))/Number(stock.price)) * 100

  let status = "fair"
  if (percentDifferent > 10) status = "undervalued"
  if (percentDifferent < -10) status = "overvalued"

   analysis.capexFactor=capexFactor
   analysis.fairValue10Cap=fairValue10Cap
   analysis.analysisPrice= Number(stock.price)
   analysis.percentDifferent=percentDifferent
   analysis.status=status

  await analysis.save()
 res.status(200).send(analysis)
}
