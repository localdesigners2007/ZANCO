// -----------------------------
// SIDEBAR PRODUCT NAVIGATION
// -----------------------------

document.addEventListener("DOMContentLoaded", function () {
    const items = document.querySelectorAll(".side-item");

    items.forEach(item => {
        item.addEventListener("click", () => {
            const page = item.getAttribute("data-page");
            if (page) {
                window.location.href = page;
            }
        });
    });
});

// -----------------------------
// LOGIN BUTTON (Optional future use)
// -----------------------------

document.addEventListener("DOMContentLoaded", function () {
    const loginBtn = document.getElementById("login-btn");

    if (loginBtn) {
        loginBtn.addEventListener("click", () => {
            alert("Login system not implemented yet.");
        });
    }
});

// -----------------------------
// SIGN-UP BUTTON → GOOGLE SIGNUP
// -----------------------------

document.addEventListener("DOMContentLoaded", function () {
    const signupBtn = document.getElementById("signup-btn");

    if (signupBtn) {
        signupBtn.addEventListener("click", () => {
            window.location.href = "https://accounts.google.com/signup";
        });
    }
});

// -----------------------------
// FEATURED PRODUCT BUTTONS
// -----------------------------

document.addEventListener("DOMContentLoaded", function () {
    const productButtons = document.querySelectorAll(".go-to-product");

    productButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const target = btn.getAttribute("data-target");
            if (target) {
                window.location.href = target;
            }
        });
    });
});
