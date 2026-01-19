const express = require("express");
const router = express.Router();
const controllers = require("../controllers/userController");
console.log("Loaded controllers:", controllers);


const { registerUser, loginUser, updateUser, deleteUser } =
  require("../controllers/userController");

const auth = require("../middleware/auth");

// Routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", auth, (req, res) => {
  res.json({
    message: "User profile",
    user: req.user
  });
});
router.put("/profile", auth, updateUser);
router.delete("/profile", auth, deleteUser);

module.exports = router;
