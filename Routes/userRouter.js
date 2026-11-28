const express = require("express");
const router = express.Router();

const {
  register,
  login,
  getProfile
} = require("../Controllers/userController");

const authMiddleware = require("../middleware/authMiddleware");


// Routes utilisateurs
router.post("/register", register);
router.post("/login", login);
router.get("/profile", authMiddleware, getProfile);

module.exports = router;