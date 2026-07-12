const form = document.getElementById("registrationForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get input values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const age = document.getElementById("age").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const gender = document.querySelector('input[name="gender"]:checked');

    // Error elements
    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("phoneError").textContent = "";
    document.getElementById("ageError").textContent = "";
    document.getElementById("genderError").textContent = "";
    document.getElementById("passwordError").textContent = "";
    document.getElementById("confirmPasswordError").textContent = "";
    document.getElementById("successMessage").textContent = "";

    let isValid = true;

    // Name Validation
    if (name === "") {
        document.getElementById("nameError").textContent = "Name is required";
        isValid = false;
    } else if (!/^[A-Za-z ]{3,}$/.test(name)) {
        document.getElementById("nameError").textContent = "Name must contain at least 3 letters";
        isValid = false;
    }

    // Email Validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        document.getElementById("emailError").textContent = "Enter a valid email";
        isValid = false;
    }

    // Phone Validation
    if (!/^[0-9]{10}$/.test(phone)) {
        document.getElementById("phoneError").textContent = "Phone number must be 10 digits";
        isValid = false;
    }

    // Age Validation
    if (age < 18) {
        document.getElementById("ageError").textContent = "Age must be 18 or above";
        isValid = false;
    }

    // Gender Validation
    if (!gender) {
        document.getElementById("genderError").textContent = "Please select a gender";
        isValid = false;
    }

    // Password Validation
    const passwordPattern =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (!passwordPattern.test(password)) {
        document.getElementById("passwordError").textContent =
            "Password must be at least 8 characters with uppercase, lowercase, number and special character";
        isValid = false;
    }

    // Confirm Password
    if (password !== confirmPassword) {
        document.getElementById("confirmPasswordError").textContent =
            "Passwords do not match";
        isValid = false;
    }

    // Success
    if (isValid) {
        document.getElementById("successMessage").textContent =
            "Registration Successful!";
        form.reset();
    }
});