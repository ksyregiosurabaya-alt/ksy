const express = require("express");
const router = express.Router();
const controller = require("../controllers/bookController");

router.get("/", controller.getBooks);
router.get("/:id", controller.getBookById);
router.post("/", controller.createBook);
router.put("/:id", controller.updateBook);
router.patch("/publish/:id", controller.publishBook);
router.patch("/:id", controller.deleteBook);

module.exports = router;
