const express = require("express");
const router = express.Router();
const controller = require("../../controllers/contentController");

router.get("/newest", controller.getNewestContents);

module.exports = router;
