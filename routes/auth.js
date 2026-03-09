const controller = require("../controller/control");
const express = require("express");
const router = express.Router();
console.log("getUserReached Routes");
router.get("/user", controller.getUser);
router.post("/register", controller.createUser);

module.exports = router;
