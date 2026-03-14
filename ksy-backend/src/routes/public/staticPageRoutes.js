const express = require("express");
const router = express.Router();
const controller = require("../../controllers/staticPageController");

router.get("/:key", controller.getStaticPageByKey);

module.exports = router;
