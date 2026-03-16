const express = require("express");
const router = express.Router();
const controller = require("../../controllers/bookController");

router.get("/", controller.getPublishedBook);

module.exports = router;
