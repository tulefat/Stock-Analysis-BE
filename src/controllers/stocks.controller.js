const User = require('../models/User')
const Stock = require('../models/Stock')
require('dotenv').config()
const axios = require("axios")


const FMP_APIKEY = process.env.FMP_APIKEY

exports.stock_index_get = async (req, res) => {
  const stocks = await axios.get (`https://financialmodelingprep.com/stable/search-name?query=${req.query.q}&apikey=${FMP_APIKEY}`)
  res.status(200).send(stocks)
}

exports.stock_index_get = async (req, res) => {
  const stocks = await axios.get ("https://financialmodelingprep.com/stable/search-name",
    {params:{ query: req.query.q|| "",
      apikey:FMP_APIKEY}
    })
  res.status(200).json(stocks.data)
}

exports.stock_create_post = async (req, res) => {
    const symbol = (req.body.symbol || "").toUpperCase()
    const name = (req.body.name || "")
    const exchange = (req.body.exchange || "")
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
