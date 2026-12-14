const express = require("express")
const router = express.Router();
const userController = require("../controllers/user.controller")
const protect = require("../middlewares/auth.middleware");
const {registerValidator,loginValidator} = require("../validators/user.validator");
const validate = require("../middlewares/validation.middleware");

router.route("/").get(protect,userController.getAllUser)
router.route("/register").post(registerValidator,validate,userController.register)
router.route("/login").post(loginValidator,validate,userController.login)

module.exports = router;