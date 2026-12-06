
// Import required packages
const express = require("express");
const path = require("path");

// Create Express application
const app = express();

// Configure EJS template engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Connect CSS and static files
app.use(express.static(path.join(__dirname, "public")));

// Receive HTML form data
app.use(express.urlencoded({ extended: true }));

// GET route - Display registration form
app.get("/", (req, res) => {
    res.render("index");
});

// POST route - Receive student details
app.post("/register", (req, res) => {
    const { name, email, department, college } = req.body;

    res.render("success", {
        name,
        email,
        department,
        college
    });
});

// Start the server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
