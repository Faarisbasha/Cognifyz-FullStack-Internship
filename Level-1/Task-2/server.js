
const express = require("express");
const path = require("path");

const app = express();

// Configure EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

// Temporary student storage
const students = [];

// Allowed departments
const departments = [
    "IT", "CSE", "AIDS", "ECE",
    "EEE", "MECH", "CIVIL"
];

// Display registration page
app.get("/", (req, res) => {
    res.render("index", {
        error: "",
        students: students
    });
});

// Handle registration
app.post("/register", (req, res) => {

    const name = String(req.body.name || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();
    const department = String(req.body.department || "").trim();
    const college = String(req.body.college || "").trim();

    let error = "";

    // Validate full name
    if (name.length < 3) {
        error = "Name must contain at least 3 characters.";
    }

    // Validate email
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        error = "Please enter a valid email address.";
    }

    // Validate department
    else if (!departments.includes(department)) {
        error = "Please select a valid department.";
    }

    // Validate college name
    else if (college.length < 3) {
        error = "Please enter a valid college name.";
    }

    // Check duplicate email
    else if (students.some(student => student.email === email)) {
        error = "This email is already registered.";
    }

    // Display validation error
    if (error) {
        return res.status(400).render("index", {
            error: error,
            students: students
        });
    }

    // Create student object
    const student = {
        id: students.length + 1,
        name,
        email,
        department,
        college
    };

    // Store student temporarily
    students.push(student);

    // Display success page
    res.render("success", student);
});

// Start server
app.listen(3000, () => {
    console.log("CampusConnect Task 2 is running!");
    console.log("http://localhost:3000");
});
