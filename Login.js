document.getElementById("registrationForm").addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent default only if there's an error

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

    // Allow form submission if all validations pass
    this.submit();
});
