const express = require("express");
const router = express.Router();

// Users
// Index
router.get("/", (req, res) => {
    res.send("Get for users");
});

// Show 
router.get("/:id", (req, res) => {
    res.send("Get for show users id");
});

// Post
router.post("/", (req, res) => {
    res.send("post for users");
});

// Delete
router.delete("/:id", (req, res) => {
    res.send("delete for users id");
});

module.exports = router;