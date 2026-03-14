const express = require("express");
const router = express.Router();
const controller = require("../../controllers/bannerController");

router.get("/", controller.getPublishedBanner);

module.exports = router;
