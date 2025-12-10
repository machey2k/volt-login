// Show / hide password
function togglePassword(id) {
    let field = document.getElementById(id);
    field.type = field.type === "password" ? "text" : "password";
}

// Display popup message
function popup(msg) {
    document.getElementById("modal-text").innerText = msg;
    document.getElementById("modal").style.display = "flex";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

/* LOGIN */
function loginUser() {
    let email = document.getElementById("login-email").value;
    let pass = document.getElementById("login-pass").value;

    if (email === "" || pass === "") {
        popup("Please fill in all fields.");
        return;
    }

    popup("Logged in successfully!");
}

/* SIGNUP */
function signupUser() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("signup-email").value;
    let pass = document.getElementById("signup-pass").value;
    let pass2 = document.getElementById("signup-pass2").value;

    if (name === "" || email === "" || pass === "" || pass2 === "") {
        popup("All fields are required.");
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        popup("Enter a valid email address.");
        return;
    }

    if (pass !== pass2) {
        popup("Passwords do not match!");
        return;
    }

    if (pass.length < 6) {
        popup("Password must be at least 6 characters.");
        return;
    }

    popup("Account created successfully!");
}
