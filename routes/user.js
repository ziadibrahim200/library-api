const { getAllUsers, getUserByID, addUser, updateUser, deleteUser } = require("../controllers/user")
const express = require("express");
const router = express.Router();

router.get("/get", getAllUsers)
router.get("/get/:d", getUserByID)
router.post("/add", addUser)
router.put("/update/:d", updateUser)
router.delete("/delete/:d", deleteUser)

module.exports = router;