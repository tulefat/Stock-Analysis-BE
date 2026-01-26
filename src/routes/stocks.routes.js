const router = require("express").Router()

const stockCtrl = require("../controllers/stocks.controller")
const middleware = require('../middleware/auth.middleware')

router.get("/search",
  middleware.stripToken,
  middleware.verifyToken,
  stockCtrl.stock_index_get
)

router.post("/",
  middleware.stripToken,
  middleware.verifyToken,
  stockCtrl.stock_create_post
)

router.get("/",
  middleware.stripToken,
  middleware.verifyToken,
  stockCtrl.stock_list_get
)

module.exports = router
