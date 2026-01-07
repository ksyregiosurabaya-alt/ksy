const express = require("express");
const router = express.Router();
const controller = require("../controllers/uploadEditorImageController");

router.post("/editor-image", controller.uploadEditorImage);

module.exports = router;
