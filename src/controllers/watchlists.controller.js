const Watchlist = require ("../models/Watchlist")

exports.watchlist_create_post = async (req, res) => {
  const userId = req.user.id
  const stockId = req.body.stockId
  const decision = req.body.decision

  const watchlist = await Watchlist.create({userId,stockId,decision})

const populated = await Watchlist.findById(watchlist._id).populate("stockId")
res.status(200).send(populated)
}

exports.watchlist_list_get = async (req,res)=>
   {
const userId = req.user.id
const list = await Watchlist.find({userId}).populate("stockId")
res.status(200).send(list)
}

exports.watchlist_update_put = async(req,res) =>
  {
  const userId = req.user.id
    const decision = req.body.decision
    const watchlist = await Watchlist.findById(req.params.id)

    watchlist.decision = decision
    await watchlist.save()

    const populated = await Watchlist.findById(watchlist._id).populate("stockId")
    res.status(200).send(populated)

}

exports.watchlist_delete_delete= async (req,res) => {
  const userId = req.user.id
  const watchlist = await Watchlist.findById(req.params.id).populate("stockId")
  await Watchlist.findByIdAndDelete(req.params.id)
  res.status(200).send(watchlist)

}
