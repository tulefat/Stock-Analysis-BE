const User = require('../models/User')
const Stock = require('../models/Stock')
require('dotenv').config()
const axios = require("axios")


const FMP_APIKEY = process.env.FMP_APIKEY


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


exports.stock_cashFlow_get = async (req, res) => {
  const symbol = (req.params.symbol || "").toUpperCase()
  const stocks = await axios.get ("https://financialmodelingprep.com/stable/cash-flow-statement",
    {params:{symbol,
      apikey:FMP_APIKEY}
    })
        await Stock.findOneAndUpdate({symbol},{
          operatingCashFlow: stocks.data[0].operatingCashFlow,
          capitalExpenditure: stocks.data[0].capitalExpenditure,
        },
       { upsert: true }
      )
  res.status(200).json(stocks.data)
}


exports.stock_sharesOutstanding_get = async (req, res) => {
  const symbol = (req.params.symbol || "").toUpperCase()
  const stocks = await axios.get ("https://financialmodelingprep.com/stable/shares-float",
    {params:{symbol,
      apikey:FMP_APIKEY}
    })
await Stock.findOneAndUpdate({symbol},{
          outstandingShares: stocks.data[0].outstandingShares,
        },
       { upsert: true })
  res.status(200).json(stocks.data)
}

exports.stock_currentPrice_get = async (req, res) => {
  const symbol = (req.params.symbol || "").toUpperCase()
  const stocks = await axios.get ("https://financialmodelingprep.com/stable/profile",
    {params:{symbol,
      apikey:FMP_APIKEY}
    })
    await Stock.findOneAndUpdate({symbol},{
          price: stocks.data[0].price,

          website: stocks.data[0].website,
          description: stocks.data[0].description,
          sector: stocks.data[0].sector,
          image: stocks.data[0].image,
          
        },
       { upsert: true })
  res.status(200).json(stocks.data)
}
