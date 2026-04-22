document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (validateForm()) {
            showSuccess();
        }
    });
});

function validateForm() {
    let isValid = true;
    const nameVal = document.getElementById("fullName").value.trim();
    if (nameVal === "") {
        showError("fullNameError", "Please enter your full name.");
        isValid = false;
    } else {
        clearError("fullNameError");
    }
    const emailVal = document.getElementById("email").value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailVal === "") {
        showError("emailError", "Please enter your email address.");
        isValid = false;
    } else if (!emailRegex.test(emailVal)) {
        showError("emailError", "Please enter a valid email (e.g.you@example.com).");
        isValid = false;
    } else {
        clearError("emailError");
    }
    const reasonVal = document.getElementById("reason").value;
    if (reasonVal === "") {
        showError("reasonError", "Please select a reason for contacting us.");
        isValid = false;
    } else {
        clearError("reasonError");
    }
    const methodSelected = document.querySelector('input[name="contactMethod"]:checked');
    if (!methodSelected) {
        showError("contactMethodError", "Please choose a preferred contactmethod.");
        isValid = false;
    } else {
        clearError("contactMethodError");
    }
    const msgVal = document.getElementById("message").value.trim();
    if (msgVal === "") {
        showError("messageError", "Please enter a message.");
        isValid = false;
    } else if (msgVal.length < 10) {
        showError("messageError", "Your message must be at least 10 characters.");
        isValid = false;
    } else {
        clearError("messageError");
    }
    return isValid;
}

function showError(spanId, message) {
    const span = document.getElementById(spanId);
    span.textContent = message;
    span.style.display = "block";
}

function clearError(spanId) {
    const span = document.getElementById(spanId);
    span.textContent = "";
    span.style.display = "none";
}

function showSuccess() {
    form.innerHTML = '<div class="success-msg">' +
    '<h2>Thank You!</h2>' +
    '<p>Your message has been received. We will be in touch within 24hours.</p>' +
    '</div>';
}