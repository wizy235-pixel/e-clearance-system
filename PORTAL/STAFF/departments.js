// ==========================================
// DEPARTMENTS PAGE
// ==========================================

// Search Departments
const searchInput = document.getElementById("searchDepartment");
const cards = document.querySelectorAll(".department-card");

searchInput.addEventListener("keyup", function () {

    const value = this.value.toLowerCase();

    cards.forEach(card => {

        const name = card.querySelector("h3").innerText.toLowerCase();

        if (name.includes(value)) {

            card.style.display = "";

        } else {

            card.style.display = "none";

        }

    });

});

// ==========================================
// MODAL
// ==========================================

const modal = document.getElementById("departmentModal");

const close = document.querySelector(".close");

const closeBtn = document.getElementById("closeBtn");

const openButtons = document.querySelectorAll(".openBtn");

// ==========================================
// OPEN DEPARTMENT
// ==========================================

openButtons.forEach(button => {

    button.addEventListener("click", function () {

        const card = this.parentElement;

        const department = card.querySelector("h3").innerText;

        const students = parseInt(
            card.querySelector("p").innerText.replace(/\D/g, "")
        );

        document.getElementById("departmentTitle").innerText = department;

        document.getElementById("totalStudents").innerText = students;

        // Demo statistics
        document.getElementById("pendingStudents").innerText =
            Math.floor(students * 0.15);

        document.getElementById("approvedStudents").innerText =
            Math.floor(students * 0.80);

        document.getElementById("rejectedStudents").innerText =
            Math.floor(students * 0.05);

        modal.style.display = "flex";

    });

});

// ==========================================
// CLOSE MODAL
// ==========================================

close.onclick = function () {

    modal.style.display = "none";

}

closeBtn.onclick = function () {

    modal.style.display = "none";

}

window.onclick = function (e) {

    if (e.target === modal) {

        modal.style.display = "none";

    }

}

// ==========================================
// ESC KEY
// ==========================================

document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {

        modal.style.display = "none";

    }

});