const { getAllCarts, getCartByID, addCart, deleteCart, updateCart } = require("../controllers/cart");
const express = require("express");
const router = express.Router();

router.get("/get", getAllCarts)
router.get("/get/:d", getCartByID)
router.post("/add", addCart)
router.put("/update/:d/:productID/", updateCart)
router.delete("/delete/:d", deleteCart)

module.exports = router;