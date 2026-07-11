// ==========================================
// REPORTS PAGE
// ==========================================

// Export Report
const exportBtn = document.getElementById("exportBtn");

exportBtn.addEventListener("click", exportReport);

function exportReport() {

    const table = document.getElementById("reportTable");

    let csv = [];

    for (let i = 0; i < table.rows.length; i++) {

        let row = [];

        for (let j = 0; j < table.rows[i].cells.length; j++) {

            row.push('"' + table.rows[i].cells[j].innerText + '"');

        }

        csv.push(row.join(","));

    }

    const csvFile = new Blob([csv.join("\n")], {

        type: "text/csv"

    });

    const downloadLink = document.createElement("a");

    downloadLink.download = "Clearance_Report.csv";

    downloadLink.href = window.URL.createObjectURL(csvFile);

    downloadLink.style.display = "none";

    document.body.appendChild(downloadLink);

    downloadLink.click();

    document.body.removeChild(downloadLink);

}

// ==========================================
// REPORT SUMMARY
// ==========================================

const totalStudents = 1250;

const approved = 980;

const pending = 215;

const rejected = 55;

const completionRate = Math.round((approved / totalStudents) * 100);

console.log("Completion Rate: " + completionRate + "%");

// ==========================================
// ROW HOVER EFFECT
// ==========================================

document.querySelectorAll("#reportTable tbody tr").forEach(row => {

    row.addEventListener("mouseenter", function () {

        this.style.cursor = "pointer";

    });

});

// ==========================================
// PAGE LOADED
// ==========================================

window.addEventListener("load", function () {

    console.log("Reports Page Loaded Successfully");

});
