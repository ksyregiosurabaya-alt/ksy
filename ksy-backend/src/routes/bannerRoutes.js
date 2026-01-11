const express = require("express");
const router = express.Router();
const controller = require("../controllers/bannerController");

router.get("/", controller.getBanners);
router.get("/count", controller.getTotalBanner);
router.get("/:id", controller.getBannerById);
router.post("/", controller.createBanner);
router.put("/:id", controller.updateBanner);
router.patch("/publish/:id", controller.publishBanner);
router.patch("/:id", controller.deleteBanner);

module.exports = router;
