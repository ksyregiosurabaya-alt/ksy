const express = require("express");
const router = express.Router();
const controller = require("../controllers/contentController");

router.get("/", controller.getContents);
router.get("/:id", controller.getContentById);
router.post("/", controller.createContent);
router.put("/:id", controller.updateContent);
router.patch("/publish/:id", controller.publishContent);
router.patch("/:id", controller.deleteContent);

module.exports = router;
