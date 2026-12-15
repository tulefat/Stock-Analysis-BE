const Stock = require('../models/Stock')
require('dotenv').config()
const axios = require("axios")

const FMP_APIKEY = process.env.FMP_APIKEY
const FMP_BASE = "https://financialmodelingprep.com/stable"

// Calls one FMP endpoint and returns its data, or sends an error and returns null.
// FMP answers an unknown symbol with an empty list, which used to crash on data[0].
const fetchFmp = async (res, path, params, { requireRows = true } = {}) => {
  try {
    const response = await axios.get(`${FMP_BASE}/${path}`, {
      params: { ...params, apikey: FMP_APIKEY },
      timeout: 15000,
    })
    const data = response.data
    if (requireRows && (!Array.isArray(data) || data.length === 0)) {
      res.status(404).send({ status: "Error", msg: `No ${path} data found for ${params.symbol || "this stock"}` })
      return null
    }
    return data
  } catch (error) {
    console.log(`FMP ${path} request failed:`, error.message)
    res.status(502).send({ status: "Error", msg: "Could not reach the stock data provider. Please try again." })
    return null
  }
}

const readSymbol = (req) => (req.params.symbol || "").trim().toUpperCase()

exports.stock_index_get = async (req, res) => {
  const data = await fetchFmp(res, "search-name", { query: req.query.q || "" }, { requireRows: false })
  if (data === null) return
  res.status(200).json(data)
}

exports.stock_create_post = async (req, res) => {
  const symbol = (req.body.symbol || "").trim().toUpperCase()
  const name = (req.body.name || "")
  const exchange = (req.body.exchange || "")

  if (!symbol) return res.status(400).send({ status: "Error", msg: "A stock symbol is required" })

  let stock = await Stock.findOne({symbol})
  if (!stock) {
    stock = await Stock.create({symbol,name,exchange})
  }

  res.json(stock)
}

exports.stock_list_get = async (req, res) => {
  const stocks = await Stock.find()
  res.status(200).send(stocks)
}

exports.stock_cashFlow_get = async (req, res) => {
  const symbol = readSymbol(req)
  const data = await fetchFmp(res, "cash-flow-statement", { symbol })
  if (data === null) return

  await Stock.findOneAndUpdate({symbol},{
    operatingCashFlow: data[0].operatingCashFlow,
    capitalExpenditure: data[0].capitalExpenditure,
  },
  { upsert: true })
  res.status(200).json(data)
}

exports.stock_sharesOutstanding_get = async (req, res) => {
  const symbol = readSymbol(req)
  const data = await fetchFmp(res, "shares-float", { symbol })
  if (data === null) return

  await Stock.findOneAndUpdate({symbol},{
    outstandingShares: data[0].outstandingShares,
  },
  { upsert: true })
  res.status(200).json(data)
}

exports.stock_currentPrice_get = async (req, res) => {
  const symbol = readSymbol(req)
  const data = await fetchFmp(res, "profile", { symbol })
  if (data === null) return

  await Stock.findOneAndUpdate({symbol},{
    price: data[0].price,
    website: data[0].website,
    description: data[0].description,
    sector: data[0].sector,
    image: data[0].image,
  },
  { upsert: true })
  res.status(200).json(data)
}
