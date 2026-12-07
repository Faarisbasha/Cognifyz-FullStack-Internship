
document.addEventListener("DOMContentLoaded", function () {

    // ========================================
    // GET HTML ELEMENTS
    // ========================================

    const form = document.getElementById("registrationForm");

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const departmentInput = document.getElementById("department");
    const collegeInput = document.getElementById("college");

    const departments = [
        "IT", "CSE", "AIDS", "ECE",
        "EEE", "MECH", "CIVIL"
    ];

    // ========================================
    // TOAST NOTIFICATIONS
    // ========================================

    function showToast(message) {

        const toastElement =
            document.getElementById("notificationToast");

        const toastMessage =
            document.getElementById("toastMessage");

        toastMessage.textContent = message;

        const toast = bootstrap.Toast.getOrCreateInstance(
            toastElement,
            { delay: 3000 }
        );

        toast.show();
    }

    // ========================================
    // CLIENT-SIDE ROUTING
    // ========================================

    const pages = document.querySelectorAll(".app-page");

    const routes = [
        "dashboard",
        "registration",
        "students"
    ];

    function navigate() {

        let route = window.location.hash.substring(1);

        if (!routes.includes(route)) {
            route = "dashboard";
        }

        // Hide inactive pages

        pages.forEach(page => {

            page.hidden = page.id !== route;

            page.classList.toggle(
                "active",
                page.id === route
            );

        });

        // Highlight active navigation

        document.querySelectorAll(
            ".sidebar a, .navbar .nav-link"
        ).forEach(link => {

            const active =
                link.getAttribute("href") === "#" + route;

            link.classList.toggle("active", active);

            if (active) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }

        });

        window.scrollTo(0, 0);
    }

    window.addEventListener("hashchange", navigate);

    // Show registration page after server error

    if (document.getElementById("serverError")) {

        history.replaceState(
            null,
            "",
            "#registration"
        );

    }

    navigate();

    // ========================================
    // FORM VALIDATION HELPERS
    // ========================================

    function showError(input, message) {

        const errorElement =
            document.getElementById(input.id + "Error");

        input.classList.remove("is-valid");

        input.classList.add("is-invalid");

        input.setAttribute("aria-invalid", "true");

        errorElement.classList.remove("success");

        errorElement.textContent = message;

        return false;
    }

    function showSuccess(input, message) {

        const errorElement =
            document.getElementById(input.id + "Error");

        input.classList.remove("is-invalid");

        input.classList.add("is-valid");

        input.setAttribute("aria-invalid", "false");

        errorElement.classList.add("success");

        errorElement.textContent = message;

        return true;
    }

    // ========================================
    // NAME VALIDATION
    // ========================================

    function validateName() {

        const name = nameInput.value.trim();

        const pattern = /^[\p{L}\p{M} .'-]+$/u;

        if (name.length === 0) {

            return showError(
                nameInput,
                "Full name is required."
            );

        }

        if (name.length < 3 || name.length > 60) {

            return showError(
                nameInput,
                "Name must contain 3 to 60 characters."
            );

        }

        if (!pattern.test(name)) {

            return showError(
                nameInput,
                "Name contains invalid characters."
            );

        }

        return showSuccess(
            nameInput,
            "Valid student name."
        );
    }

    // ========================================
    // EMAIL VALIDATION
    // ========================================

    function validateEmail() {

        const email = emailInput.value
            .trim()
            .toLowerCase();

        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email.length === 0) {

            return showError(
                emailInput,
                "Email address is required."
            );

        }

        if (!pattern.test(email) || email.length > 254) {

            return showError(
                emailInput,
                "Please enter a valid email address."
            );

        }

        // Check existing student emails

        const existingEmails = Array.from(
            document.querySelectorAll(".student-row")
        ).map(row => row.dataset.email.toLowerCase());

        if (existingEmails.includes(email)) {

            return showError(
                emailInput,
                "This email is already registered."
            );

        }

        return showSuccess(
            emailInput,
            "Valid email address."
        );
    }

    // ========================================
    // DEPARTMENT VALIDATION
    // ========================================

    function validateDepartment() {

        const department = departmentInput.value;

        if (!departments.includes(department)) {

            return showError(
                departmentInput,
                "Please select a department."
            );

        }

        return showSuccess(
            departmentInput,
            "Department selected."
        );
    }

    // ========================================
    // COLLEGE VALIDATION
    // ========================================

    function validateCollege() {

        const college = collegeInput.value.trim();

        if (college.length < 3 || college.length > 100) {

            return showError(
                collegeInput,
                "College name must contain 3 to 100 characters."
            );

        }

        return showSuccess(
            collegeInput,
            "Valid college name."
        );
    }

    // ========================================
    // REAL-TIME EVENT LISTENERS
    // ========================================

    nameInput.addEventListener(
        "input",
        validateName
    );

    emailInput.addEventListener(
        "input",
        validateEmail
    );

    departmentInput.addEventListener(
        "change",
        validateDepartment
    );

    collegeInput.addEventListener(
        "input",
        validateCollege
    );

    // ========================================
    // FORM SUBMISSION
    // ========================================

    // Enable custom JavaScript validation

    form.noValidate = true;

    form.addEventListener("submit", function (event) {

        const validName = validateName();

        const validEmail = validateEmail();

        const validDepartment = validateDepartment();

        const validCollege = validateCollege();

        if (
            !validName ||
            !validEmail ||
            !validDepartment ||
            !validCollege
        ) {

            event.preventDefault();

            showToast(
                "Please correct the highlighted fields."
            );

            const firstInvalid =
                form.querySelector(".is-invalid");

            if (firstInvalid) {
                firstInvalid.focus();
            }

        }

    });

    // ========================================
    // RESET FORM
    // ========================================

    form.addEventListener("reset", function () {

        const fields = [
            nameInput,
            emailInput,
            departmentInput,
            collegeInput
        ];

        fields.forEach(input => {

            input.classList.remove(
                "is-valid",
                "is-invalid"
            );

            input.removeAttribute("aria-invalid");

            const message = document.getElementById(
                input.id + "Error"
            );

            message.textContent = "";

            message.classList.remove("success");

        });

        const serverError =
            document.getElementById("serverError");

        if (serverError) {
            serverError.hidden = true;
        }

        showToast("Registration form cleared.");

    });

    // ========================================
    // STUDENT SEARCH AND FILTERING
    // ========================================

    const searchInput =
        document.getElementById("searchInput");

    const departmentFilter =
        document.getElementById("departmentFilter");

    const sortSelect =
        document.getElementById("sortSelect");

    const studentTable =
        document.getElementById("studentTable");

    const resultCount =
        document.getElementById("resultCount");

    const noResults =
        document.getElementById("noResults");

    const clearFilters =
        document.getElementById("clearFilters");

    const studentRows = Array.from(
        document.querySelectorAll(".student-row")
    );

    function updateStudents() {

        const search = searchInput.value
            .trim()
            .toLowerCase();

        const department = departmentFilter.value;

        const sort = sortSelect.value;

        // Filter student records

        const filteredStudents = studentRows.filter(row => {

            const name = row.dataset.name.toLowerCase();

            const email = row.dataset.email.toLowerCase();

            const studentDepartment =
                row.dataset.department;

            const matchesSearch =
                name.includes(search) ||
                email.includes(search);

            const matchesDepartment =
                department === "all" ||
                studentDepartment === department;

            return matchesSearch && matchesDepartment;

        });

        // Sort student records

        filteredStudents.sort((a, b) => {

            if (sort === "az") {

                return a.dataset.name.localeCompare(
                    b.dataset.name
                );

            }

            if (sort === "za") {

                return b.dataset.name.localeCompare(
                    a.dataset.name
                );

            }

            if (sort === "newest") {

                return Number(b.dataset.id) -
                       Number(a.dataset.id);

            }

            return Number(a.dataset.id) -
                   Number(b.dataset.id);

        });

        // Hide all existing rows

        studentRows.forEach(row => {
            row.hidden = true;
        });

        // Display matching rows

        filteredStudents.forEach(row => {

            row.hidden = false;

            studentTable.appendChild(row);

        });

        // Update result counter

        resultCount.textContent =
            `Showing ${filteredStudents.length} of ` +
            `${studentRows.length} students`;

        // Display empty state

        noResults.hidden =
            filteredStudents.length !== 0;

    }

    // ========================================
    // SEARCH EVENT
    // ========================================

    searchInput.addEventListener(
        "input",
        updateStudents
    );

    // ========================================
    // FILTER EVENT
    // ========================================

    departmentFilter.addEventListener(
        "change",
        updateStudents
    );

    // ========================================
    // SORT EVENT
    // ========================================

    sortSelect.addEventListener(
        "change",
        updateStudents
    );

    // ========================================
    // CLEAR FILTERS
    // ========================================

    clearFilters.addEventListener("click", function () {

        searchInput.value = "";

        departmentFilter.value = "all";

        sortSelect.value = "default";

        updateStudents();

        showToast("Filters cleared successfully!");

    });

    // ========================================
    // INITIALIZE STUDENT TABLE
    // ========================================

    updateStudents();

    console.log("CampusConnect Task 4 initialized successfully!");

});
