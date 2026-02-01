const Watchlist = require ("../models/Watchlist")

exports.watchlist_create_post = async (req, res) => {
  const userId = req.body.userId
  const stockId = req.body.stockId
  const decision = req.body.decision

  const watchlist = await Watchlist.create({userId,stockId,decision})



res.status(200).send(watchlist)
}

exports.watchlist_list_get = async (req,res)=>
   {
const userId = req.query.userId
const list = await Watchlist.find({userId})
res.status(200).send(list)
}

exports.watchlist_update_put = async(req,res) =>
  {
  const userId = req.body.userId
    const decision = req.body.decision
    const watchlist = await Watchlist.findById(req.params.id)

    watchlist.decision = decision
    await watchlist.save()

    res.status(200).send(watchlist)
}

exports.watchlist_delete_delete= async (req,res) => {
  const userId = req.body.userId
  const watchlist = await Watchlist.findById(req.params.id)
  await Watchlist.findByIdAndDelete(req.params.id)
  res.status(200).send(watchlist)
}
