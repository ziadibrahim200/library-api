const fs = require("fs");
const path = require("path");
const userPath = path.join(__dirname, "../models/user.json");

const getAllUsers = (req, res) => {
    let users = JSON.parse(fs.readFileSync(userPath, "utf-8"));
    res.status(200).json(users);
}

const getUserByID = (req, res) => {
    let id = parseInt(req.params.d);
    let users = JSON.parse(fs.readFileSync(userPath, "utf-8"));
    let targetUser = users.filter(e => e.id === id);
    if (targetUser) {
        res.status(200).json(targetUser);
    } else {
        res.status(404).json({message: "User Not Found"});
    }
}

const addUser = (req, res) => {
    let user = req.body;
    let users = JSON.parse(fs.readFileSync(userPath, "utf-8"));
    users.push(user);
    fs.writeFileSync(userPath, JSON.stringify(users));
    res.status(201).json({message: "User Added"});
}

const updateUser = (req, res) => {
    let id = parseInt(req.params.d);
    let newData = req.body;
    let users = JSON.parse(fs.readFileSync(userPath, "utf-8"));
    let targetUser = users.find(e => e.id === id);
    let updatedUser = {...targetUser, name: newData.name, email: newData.email};
    let newUsers = users.map(e => e.id === id ? updatedUser : e);
    fs.writeFileSync(userPath, JSON.stringify(newUsers));
    res.status(200).json({message: "User Updated"});
}

const deleteUser = (req, res) => {
    let userIDToDelete = parseInt(req.params.d);
    let users = JSON.parse(fs.readFileSync(userPath, "utf-8"));
    let newUsers = [];
    users.forEach(e => {
        if (!(e.id === userIDToDelete)) {
            newUsers.push(e);
        }
    });
    fs.writeFileSync(userPath, JSON.stringify(newUsers));
    res.status(200).json({message: "User Deleted"});
}

module.exports = { getAllUsers, getUserByID, addUser, updateUser, deleteUser }