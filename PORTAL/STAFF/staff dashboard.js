const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", function (e) {

        e.preventDefault();

        if (confirm("Are you sure you want to logout?")) {

            localStorage.removeItem("loggedInUser");
            localStorage.removeItem("userRole");

            window.location.href = "/index.html";

        }

    });
}