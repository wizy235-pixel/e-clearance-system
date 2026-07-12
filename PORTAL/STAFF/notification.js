/* ==========================================
STAFF NOTIFICATIONS SYSTEM
========================================== */

const notifications = document.querySelectorAll(".notification-card");
const searchInput = document.getElementById("searchNotification");
const filterButtons = document.querySelectorAll(".filter");
const markAllBtn = document.getElementById("markAllRead");
const badge = document.getElementById("notificationCount");
const emptyState = document.getElementById("emptyState");

/* ==========================================
UPDATE BADGE
========================================== */

function updateBadge() {

    let unread = document.querySelectorAll(".notification-card.unread").length;

    badge.textContent = unread;

    if (unread === 0) {

        badge.style.display = "none";

    } else {

        badge.style.display = "inline-flex";

    }

}

/* ==========================================
SEARCH NOTIFICATIONS
========================================== */

searchInput.addEventListener("keyup", function () {

    const value = this.value.toLowerCase();

    let visible = 0;

    notifications.forEach(card => {

        const text = card.innerText.toLowerCase();

        if (text.includes(value)) {

            card.style.display = "flex";

            visible++;

        } else {

            card.style.display = "none";

        }

    });

    if (visible === 0) {

        emptyState.style.display = "flex";

    } else {

        emptyState.style.display = "none";

    }

});

/* ==========================================
FILTERS
========================================== */

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        this.classList.add("active");

        const filter = this.dataset.filter;

        let visible = 0;

        notifications.forEach(card => {

            if (filter === "all") {

                card.style.display = "flex";

                visible++;

            }

            else if (filter === "unread") {

                if (card.classList.contains("unread")) {

                    card.style.display = "flex";

                    visible++;

                } else {

                    card.style.display = "none";

                }

            }

            else {

                if (card.classList.contains(filter)) {

                    card.style.display = "flex";

                    visible++;

                }

                else {

                    card.style.display = "none";

                }

            }

        });

        if (visible === 0) {

            emptyState.style.display = "flex";

        }

        else {

            emptyState.style.display = "none";

        }

    });

});
/* ==========================================
MARK ALL AS READ
========================================== */

if (markAllBtn) {

    markAllBtn.addEventListener("click", function () {

        notifications.forEach(card => {

            card.classList.remove("unread");

        });

        updateBadge();

        alert("All notifications marked as read.");

    });

}

/* ==========================================
MARK INDIVIDUAL NOTIFICATION AS READ
========================================== */

const readButtons = document.querySelectorAll(".readBtn");

readButtons.forEach(button => {

    button.addEventListener("click", function () {

        const card = this.closest(".notification-card");

        if (card) {

            card.classList.remove("unread");

            updateBadge();

            this.innerHTML = '<i class="fa-solid fa-check"></i> Read';

            this.disabled = true;

        }

    });

});

/* ==========================================
VIEW BUTTONS
========================================== */

const viewButtons = document.querySelectorAll(".viewBtn");

viewButtons.forEach(button => {

    button.addEventListener("click", function () {

        alert("This feature will open the notification details.");

    });

});

/* ==========================================
DETAIL BUTTONS
========================================== */

const detailButtons = document.querySelectorAll(".detailsBtn");

detailButtons.forEach(button => {

    button.addEventListener("click", function () {

        alert("Showing full notification details.");

    });

});

/* ==========================================
REPLY BUTTONS
========================================== */

const replyButtons = document.querySelectorAll(".replyBtn");

replyButtons.forEach(button => {

    button.addEventListener("click", function () {

        alert("Reply feature coming soon.");

    });

});

/* ==========================================
DOWNLOAD REPORT
========================================== */

const downloadButtons = document.querySelectorAll(".downloadBtn");

downloadButtons.forEach(button => {

    button.addEventListener("click", function () {

        alert("Weekly report downloaded successfully.");

    });

});

/* ==========================================
INITIAL BADGE UPDATE
========================================== */

updateBadge();
/* ==========================================
SETTINGS MODAL
========================================== */

const settingsBtn = document.getElementById("notificationSettings");
const modal = document.getElementById("notificationModal");
const closeModal = document.getElementById("closeModal");
const saveSettings = document.getElementById("saveSettings");

if (settingsBtn && modal) {

    settingsBtn.addEventListener("click", () => {

        modal.style.display = "flex";

    });

}

if (closeModal && modal) {

    closeModal.addEventListener("click", () => {

        modal.style.display = "none";

    });

}

window.addEventListener("click", (e) => {

    if (e.target === modal) {

        modal.style.display = "none";

    }

});

/* ==========================================
SAVE SETTINGS
========================================== */

if (saveSettings) {

    saveSettings.addEventListener("click", () => {

        const checkboxes = document.querySelectorAll(
            "#notificationModal input[type='checkbox']"
        );

        const settings = [];

        checkboxes.forEach(box => {

            settings.push(box.checked);

        });

        localStorage.setItem(
            "staffNotificationSettings",
            JSON.stringify(settings)
        );

        alert("Notification settings saved successfully.");

        modal.style.display = "none";

    });

}

/* ==========================================
LOAD SETTINGS
========================================== */

const saved = localStorage.getItem("staffNotificationSettings");

if (saved) {

    const settings = JSON.parse(saved);

    const checkboxes = document.querySelectorAll(
        "#notificationModal input[type='checkbox']"
    );

    checkboxes.forEach((box, index) => {

        if (settings[index] !== undefined) {

            box.checked = settings[index];

        }

    });

}

/* ==========================================
LOGOUT
========================================== */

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