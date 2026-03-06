const router = require("express").Router();
const authController = require("../controllers/authController");

router.post("/login", authController.login);
router.post("/member-login", authController.memberLogin);

module.exports = router;
