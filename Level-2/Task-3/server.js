
const express = require("express");
const path = require("path");

const app = express();

// ========================================
// EJS CONFIGURATION
// ========================================

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ========================================
// MIDDLEWARE
// ========================================

app.use(express.static(path.join(__dirname, "public")));

app.use(express.urlencoded({ extended: true }));

// ========================================
// BOOTSTRAP CONFIGURATION
// ========================================

app.use("/bootstrap", express.static(
    path.join(__dirname, "node_modules", "bootstrap", "dist")
));

// Bootstrap Icons
app.use("/bootstrap-icons", express.static(
    path.join(__dirname, "node_modules", "bootstrap-icons", "font")
));

// ========================================
// TEMPORARY STUDENT STORAGE
// ========================================

const students = [];

// Allowed departments
const departments = [
    "IT",
    "CSE",
    "AIDS",
    "ECE",
    "EEE",
    "MECH",
    "CIVIL"
];

// ========================================
// HOME PAGE
// ========================================

app.get("/", (req, res) => {

    res.render("index", {
        error: "",
        students: students
    });

});

// ========================================
// STUDENT REGISTRATION
// ========================================

app.post("/register", (req, res) => {

    const name = String(req.body.name || "").trim();

    const email = String(req.body.email || "")
        .trim()
        .toLowerCase();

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

    // Prevent duplicate email registration
    else if (students.some(student => student.email === email)) {
        error = "This email is already registered.";
    }

    // Display validation errors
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

    // Store student in temporary array
    students.push(student);

    // Display registration success page
    res.render("success", student);

});

// ========================================
// START SERVER
// ========================================

const PORT = 3001;

app.listen(PORT, () => {

    console.log("======================================");
    console.log("CampusConnect Task 3 is running!");
    console.log("Cognifyz Internship - Level 2 Task 3");
    console.log(`http://localhost:${PORT}`);
    console.log("======================================");

});
