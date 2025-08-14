document.getElementById("registrationForm").addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent default form submission for now

    const phoneInput = document.getElementById("phone").value.trim();
    const emailInput = document.getElementById("email").value.trim();
    const passwordInput = document.getElementById("password").value.trim();
    const confirmPasswordInput = document.getElementById("confirmPassword").value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Validate phone number length
    if (phoneInput.length !== 10 || isNaN(phoneInput)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    // Validate email format
    if (!emailRegex.test(emailInput)) {
        alert("Please enter a valid email address.");
        return;
    }

    // Validate password length (exactly 5 characters)
    const passwordPattern = /^[A-Za-z\d!@#$%^&*]{5}$/;
    if (!passwordPattern.test(passwordInput)) {
        alert("Password must be exactly 5 characters long.");
        return;
    }

    // Validate that password and confirm password match
    if (passwordInput !== confirmPasswordInput) {
        alert("Passwords do not match.");
        return;
    }

    // If validation passes, show success message
    const successMessage = document.createElement("p");
    successMessage.textContent = "Registered successfully!";
    successMessage.style.color = "green";
    successMessage.style.fontWeight = "bold";
    successMessage.style.marginTop = "10px";

    // Clear previous success messages
    const formContainer = document.querySelector(".form-container");
    const existingMessage = formContainer.querySelector("p");
    if (existingMessage) {
        existingMessage.remove();
    }

    formContainer.appendChild(successMessage);

    // Optionally clear the form after successful submission
    document.getElementById("registrationForm").reset();
});
document.addEventListener('DOMContentLoaded', function() {
    const roleSelect = document.getElementById('role');
    const agentFields = document.getElementById('agentFields');

    roleSelect.addEventListener('change', function() {
        if (roleSelect.value === 'agent') {
            agentFields.style.display = 'block';
        } else {
            agentFields.style.display = 'none';
        }
    });
});

