const router = require("express").Router()

const watchlistCtrl = require("../controllers/watchlists.controller")
const middleware = require('../middleware/auth.middleware')

router.post("/watchlist",
  middleware.stripToken,
  middleware.verifyToken,
  watchlistCtrl.watchlist_create_post
)

router.get("/watchlist",
  middleware.stripToken,
  middleware.verifyToken,
  watchlistCtrl.watchlist_list_get
)

router.put("/watchlist/:id",
  middleware.stripToken,
  middleware.verifyToken,
  watchlistCtrl.watchlist_update_put
)

router.delete("/watchlist/:id",
  middleware.stripToken,
  middleware.verifyToken,
  watchlistCtrl.watchlist_delete_delete
)


module.exports = router


