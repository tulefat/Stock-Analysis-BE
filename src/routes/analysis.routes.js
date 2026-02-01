const router = require("express").Router()

const analysisCtrl = require("../controllers/analysis.controller")
const middleware = require('../middleware/auth.middleware')

router.post("/analysis",
  middleware.stripToken,
  middleware.verifyToken,
  analysisCtrl.analysis_create_post
)

router.get("/analysis/:userId",
  middleware.stripToken,
  middleware.verifyToken,
  analysisCtrl.analysis_list_get
)

router.put("/analysis/:analysisId",
  middleware.stripToken,
  middleware.verifyToken,
  analysisCtrl.analysis_update_put
)


module.exports = router

