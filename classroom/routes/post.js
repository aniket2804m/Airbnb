const express = require("express");
const router = express.Router();

// Posts
// Index
router.get("/", (req, res) => {
    res.send("Get for posts");
});

// Show 
router.get("/:id", (req, res) => {
    res.send("Get for show posts id");
});

// Post
router.post("/", (req, res) => {
    res.send("post for posts");
});

// Delete
router.delete("/:id", (req, res) => {
    res.send("delete for posts id");
});

module.exports = router;