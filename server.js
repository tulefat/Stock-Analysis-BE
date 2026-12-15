// ----------- Dependencies and packages ---------------
const dotenv = require("dotenv")
dotenv.config()

const mongoose = require("./src/config/db")
const express = require("express")
const app = express()
const logger = require('morgan')
const cors = require('cors')

app.use(cors())
app.use(logger('dev'))
app.use(express.json())
app.use(express.urlencoded({ extended: false }))

// --------------- Required Routes ------------------
const analysisRouter = require("./src/routes/analysis.routes")
const stockRouter = require("./src/routes/stocks.routes")
const AuthRouter = require('./src/routes/auth.routes')
const watchlistRouter = require('./src/routes/watchlists.routes')

// --------------- Use the routes ---------------
app.use('/auth', AuthRouter)
app.use("/stocks", stockRouter)
app.use("/analysis", analysisRouter)
app.use('/watchlist', watchlistRouter)


// ----- DB Connection ----
const port = process.env.PORT ? process.env.PORT : 3000

app.use("/", (req, res) => {
  res.send("connected to Stock-Analysis")
})

// ----- Catch any error a route didn't handle and answer with JSON instead of crashing ----
app.use((err, req, res, next) => {
  console.log(err)
  if (res.headersSent) return next(err)
  res.status(500).send({ status: "Error", msg: "Something went wrong on the server" })
})

// ----------- Start the BE server ----------------
app.listen(port, () => {
  console.log(`App is listening in port ${port}`)
})
