const mongoose = require("mongoose")
const Watchlist = require ("../models/Watchlist")

const DECISIONS = ["Buy", "Watch", "Sell"]

exports.watchlist_create_post = async (req, res) => {
  const userId = req.user.id
  const stockId = req.body.stockId
  const decision = req.body.decision

  if (!mongoose.isValidObjectId(stockId))
    return res.status(400).send({ status: "Error", msg: "A valid stockId is required" })
  if (!DECISIONS.includes(decision))
    return res.status(400).send({ status: "Error", msg: "Decision must be Buy, Watch or Sell" })

  const watchlist = await Watchlist.create({userId,stockId,decision})

  const populated = await Watchlist.findById(watchlist._id).populate("stockId")
  res.status(200).send(populated)
}

exports.watchlist_list_get = async (req,res) => {
  const userId = req.user.id
  const list = await Watchlist.find({userId}).populate("stockId")
  res.status(200).send(list)
}

exports.watchlist_update_put = async (req,res) => {
  const userId = req.user.id
  const decision = req.body.decision

  if (!mongoose.isValidObjectId(req.params.id))
    return res.status(404).send({ status: "Error", msg: "Watchlist item not found" })
  if (!DECISIONS.includes(decision))
    return res.status(400).send({ status: "Error", msg: "Decision must be Buy, Watch or Sell" })

  // Only find the item if it belongs to the signed-in user
  const watchlist = await Watchlist.findOne({ _id: req.params.id, userId })
  if (!watchlist)
    return res.status(404).send({ status: "Error", msg: "Watchlist item not found" })

  watchlist.decision = decision
  await watchlist.save()

  const populated = await Watchlist.findById(watchlist._id).populate("stockId")
  res.status(200).send(populated)
}

exports.watchlist_delete_delete = async (req,res) => {
  const userId = req.user.id

  if (!mongoose.isValidObjectId(req.params.id))
    return res.status(404).send({ status: "Error", msg: "Watchlist item not found" })

  // Only delete the item if it belongs to the signed-in user
  const watchlist = await Watchlist.findOneAndDelete({ _id: req.params.id, userId }).populate("stockId")
  if (!watchlist)
    return res.status(404).send({ status: "Error", msg: "Watchlist item not found" })

  res.status(200).send(watchlist)
}
