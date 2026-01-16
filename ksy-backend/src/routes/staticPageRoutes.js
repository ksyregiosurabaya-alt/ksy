const express = require("express");
const router = express.Router();
const controller = require("../controllers/staticPageController");

router.get("/", controller.getStaticPage);
router.put("/:key", controller.updateStaticPage);

module.exports = router;
