// ==========================================
// E-CLEARANCE STAFF REQUESTS
// ==========================================

// SEARCH
const searchInput = document.getElementById("searchInput");
const rows = document.querySelectorAll("#requestTable tbody tr");

searchInput.addEventListener("keyup", function () {

    const value = this.value.toLowerCase();

    rows.forEach(row => {

        if (row.innerText.toLowerCase().includes(value)) {

            row.style.display = "";

        } else {

            row.style.display = "none";

        }

    });

});

// ==========================================
// MODAL
// ==========================================

const modal = document.getElementById("studentModal");

const close = document.querySelector(".close");

const closeBtn = document.getElementById("closeBtn");

let currentRow = null;

// ==========================================
// VIEW BUTTON
// ==========================================

document.querySelectorAll(".viewBtn").forEach(button => {

    button.onclick = function () {

        currentRow = this.closest("tr");

        document.getElementById("studentName").innerHTML =
            currentRow.cells[0].innerHTML;

        document.getElementById("studentID").innerHTML =
            currentRow.cells[1].innerHTML;

        document.getElementById("studentDepartment").innerHTML =
            currentRow.cells[2].innerHTML;

        document.getElementById("studentDate").innerHTML =
            currentRow.cells[3].innerHTML;

        document.getElementById("studentStatus").innerHTML =
            currentRow.cells[4].innerText;

        modal.style.display = "flex";

    };

});
// ==========================================
// CLOSE MODAL
// ==========================================

close.onclick=function(){

modal.style.display="none";

}

closeBtn.onclick=function(){

modal.style.display="none";

}

window.onclick=function(e){

if(e.target===modal){

modal.style.display="none";

}

}
// ==========================================
// APPROVE BUTTON
// ==========================================

const approveBtn = document.getElementById("approveBtn");

approveBtn.onclick = function () {

    if (!currentRow) return;

    if (confirm("Approve this student's clearance?")) {

        const status = currentRow.querySelector(".pending, .approved, .rejected");

        status.className = "approved";

        status.innerHTML = "Approved";

        document.getElementById("studentStatus").innerHTML = "Approved";

        modal.style.display = "none";

        updateStatistics();

    }

};

// ==========================================
// REJECT BUTTON
// ==========================================

const rejectBtn = document.getElementById("rejectBtn");

rejectBtn.onclick = function () {

    if (!currentRow) return;

    const remark = document.getElementById("remark").value.trim();

    if (remark === "") {

        alert("Please enter a reason before rejecting.");

        return;

    }

    const status = currentRow.querySelector(".pending, .approved, .rejected");

    status.className = "rejected";

    status.innerHTML = "Rejected";

    document.getElementById("studentStatus").innerHTML = "Rejected";

    modal.style.display = "none";

    updateStatistics();

};

// ==========================================
// UPDATE DASHBOARD NUMBERS
// ==========================================

function updateStatistics() {

    const pending = document.querySelectorAll(".pending").length;

    const approved = document.querySelectorAll(".approved").length;

    const rejected = document.querySelectorAll(".rejected").length;

    const total = pending + approved + rejected;

    const pendingCard = document.getElementById("pendingCount");

    const approvedCard = document.getElementById("approvedCount");

    const rejectedCard = document.getElementById("rejectedCount");

    const totalCard = document.getElementById("totalCount");

    if (pendingCard) pendingCard.innerHTML = pending;

    if (approvedCard) approvedCard.innerHTML = approved;

    if (rejectedCard) rejectedCard.innerHTML = rejected;

    if (totalCard) totalCard.innerHTML = total;

}

updateStatistics();