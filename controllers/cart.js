const fs = require("fs");
const path = require("path");
const cartPath = path.join(__dirname, "../models/cart.json");

const getAllCarts = (req, res) => {
    let carts = JSON.parse(fs.readFileSync(cartPath, "utf-8"));
    res.status(200).json(carts);
}

const getCartByID = (req, res) => {
    let id = parseInt(req.params.d);
    let carts = JSON.parse(fs.readFileSync(cartPath, "utf-8"));
    let targetCart = carts.filter(e => e["cartId"] === id);
    if (targetCart) {
        res.status(200).json(targetCart);
    } else {
        res.status(404).json({message: "Cart Not Found"});
    }
}

const addCart = (req, res) => {
    let cart = req.body;
    let carts = JSON.parse(fs.readFileSync(cartPath, "utf-8"));
    carts.push(cart);
    fs.writeFileSync(cartPath, JSON.stringify(carts));
    res.status(201).json({message: "Cart Added"});
}

const updateCart = (req, res) => {
    let id = parseInt(req.params.d);
    let productID = parseInt(req.params.productID);
    let newData = req.body;
    let carts = JSON.parse(fs.readFileSync(cartPath, "utf-8"));
    let targetCart = carts.find(e => e["cartId"] === id);
    targetCart.products.forEach(e => {
        if (e.productId === productID) {
            e.price = newData.price
            e.quantity = newData.quantity
        }
    })
    targetCart.totalPrice = newData.totalPrice;
    let newCarts = carts.map(e => e["cartId"] === id ? targetCart : e);
    fs.writeFileSync(cartPath, JSON.stringify(newCarts));
    res.status(200).json({message: "Cart Updated"});
}

const deleteCart = (req, res) => {
    let cartIDToDelete = parseInt(req.params.d);
    let carts = JSON.parse(fs.readFileSync(cartPath, "utf-8"));
    let newCarts = [];
    carts.forEach(e => {
        if (!(e["cartId"] === cartIDToDelete)) {
            newCarts.push(e);
        }
    });
    fs.writeFileSync(cartPath, JSON.stringify(newCarts));
    res.status(200).json({message: "Cart Deleted"});
}

module.exports = { getAllCarts, getCartByID, addCart, updateCart, deleteCart }