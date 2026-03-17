const express = require("express");
const router = express.Router();
const controller = require("../../controllers/contentController");

router.get("/newest", controller.getNewestContents);
router.get("/", controller.getPublishedContent);
router.get("/:id", controller.getPublishedContentById);

module.exports = router;
