const express = require("express");
const router = express.Router();
const controller = require("../controllers/memberController");

router.get("/", controller.getMembers);
router.get("/:id", controller.getMemberById);
router.post("/", controller.createMember);
router.put("/:id", controller.updateMember);
router.patch("/:id", controller.deleteMember);

module.exports = router;
