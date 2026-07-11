// ==========================================
// STUDENTS PAGE
// ==========================================

// Search
const searchInput = document.getElementById("searchStudent");
const tableRows = document.querySelectorAll("#studentTable tbody tr");

searchInput.addEventListener("keyup", function () {

    const value = this.value.toLowerCase();

    tableRows.forEach(row => {

        if (row.innerText.toLowerCase().includes(value)) {

            row.style.display = "";

        } else {

            row.style.display = "none";

        }

    });

});

// ==========================================
// Department Filter
// ==========================================

const departmentFilter = document.getElementById("departmentFilter");

departmentFilter.addEventListener("change", function () {

    const department = this.value;

    tableRows.forEach(row => {

        if (
            department === "All Departments" ||
            row.cells[3].innerText === department
        ) {

            row.style.display = "";

        } else {

            row.style.display = "none";

        }

    });

});

// ==========================================
// Modal
// ==========================================

const modal = document.getElementById("studentModal");

const close = document.querySelector(".close");

const closeBtn = document.getElementById("closeBtn");

let currentRow = null;

// ==========================================
// View Student
// ==========================================

document.querySelectorAll(".viewBtn").forEach(button => {

    button.onclick = function () {

        currentRow = this.closest("tr");

        document.getElementById("studentImage").src =
            currentRow.cells[0].querySelector("img").src;

        document.getElementById("studentName").innerHTML =
            currentRow.cells[1].innerHTML;

        document.getElementById("studentID").innerHTML =
            currentRow.cells[2].innerHTML;

        document.getElementById("studentDepartment").innerHTML =
            currentRow.cells[3].innerHTML;

        document.getElementById("studentLevel").innerHTML =
            currentRow.cells[4].innerHTML + " Level";

        document.getElementById("studentStatus").innerHTML =
            currentRow.cells[5].innerHTML;

        modal.style.display = "flex";

    };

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
// ESC KEY CLOSES MODAL
// ==========================================

document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {

        modal.style.display = "none";

    }

});

// ==========================================
// AUTO EMAIL & PHONE
// ==========================================

function generateEmail(name) {

    return name
        .toLowerCase()
        .replace(/\s+/g, ".") + "@student.edu.ng";

}

function generatePhone() {

    return "+234 " +

        Math.floor(700 + Math.random() * 200) +

        " " +

        Math.floor(100 + Math.random() * 900) +

        " " +

        Math.floor(1000 + Math.random() * 9000);

}

document.querySelectorAll(".viewBtn").forEach(button => {

    button.addEventListener("click", function () {

        const row = this.closest("tr");

        const studentName = row.cells[1].innerText;

        document.getElementById("studentEmail").innerHTML =
            generateEmail(studentName);

        document.getElementById("studentPhone").innerHTML =
            generatePhone();

    });

});