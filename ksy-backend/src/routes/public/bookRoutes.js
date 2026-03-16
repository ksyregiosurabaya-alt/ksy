const express = require("express");
const router = express.Router();
const controller = require("../../controllers/bookController");

router.get("/", controller.getPublishedBook);
router.get("/:id", controller.getPublishedBookById);
router.get("/pages/:id", controller.getBookPagesByBookIdAndPage);

module.exports = router;
