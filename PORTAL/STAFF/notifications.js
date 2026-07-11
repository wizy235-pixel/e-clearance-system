// ==========================================
// NOTIFICATIONS PAGE
// ==========================================

const notifications = document.querySelectorAll(".notification");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filterBtn");
const markAllBtn = document.getElementById("markAllBtn");
const notificationCount = document.getElementById("notificationCount");
const container = document.getElementById("notificationContainer");
const emptyState = document.getElementById("emptyState");

// ==========================================
// UPDATE UNREAD COUNT
// ==========================================

function updateCount() {

    const unread = document.querySelectorAll(".notification.unread").length;

    notificationCount.innerText = unread;

    if (unread === 0) {

        notificationCount.style.display = "none";

    } else {

        notificationCount.style.display = "inline-block";

    }

}

// ==========================================
// CHECK EMPTY
// ==========================================

function checkEmpty() {

    if (container.children.length === 0) {

        emptyState.style.display = "block";

    } else {

        emptyState.style.display = "none";

    }

}

// ==========================================
// SEARCH
// ==========================================

searchInput.addEventListener("keyup", function () {

    const value = this.value.toLowerCase();

    document.querySelectorAll(".notification").forEach(notification => {

        if (notification.innerText.toLowerCase().includes(value)) {

            notification.style.display = "flex";

        } else {

            notification.style.display = "none";

        }

    });

});

// ==========================================
// FILTERS
// ==========================================

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        this.classList.add("active");

        const filter = this.dataset.filter;

        document.querySelectorAll(".notification").forEach(notification => {

            notification.style.display = "flex";

            if (filter === "unread" && !notification.classList.contains("unread")) {

                notification.style.display = "none";

            }

            if (filter === "today" && !notification.classList.contains("today")) {

                notification.style.display = "none";

            }

            if (filter === "week" && !notification.classList.contains("week")) {

                notification.style.display = "none";

            }

        });

    });

});

// ==========================================
// MARK READ
// ==========================================

document.querySelectorAll(".readBtn").forEach(button => {

    button.addEventListener("click", function () {

        const notification = this.closest(".notification");

        notification.classList.remove("unread");

        this.innerHTML = "Read";

        this.disabled = true;

        updateCount();

    });

});

// ==========================================
// DELETE
// ==========================================

document.querySelectorAll(".deleteBtn").forEach(button => {

    button.addEventListener("click", function () {

        const notification = this.closest(".notification");

        notification.remove();

        updateCount();

        checkEmpty();

    });

});

// ==========================================
// PIN
// ==========================================

document.querySelectorAll(".pinBtn").forEach(button => {

    button.addEventListener("click", function () {

        const notification = this.closest(".notification");

        container.prepend(notification);

    });

});

// ==========================================
// MARK ALL READ
// ==========================================

markAllBtn.addEventListener("click", function () {

    document.querySelectorAll(".notification").forEach(notification => {

        notification.classList.remove("unread");

    });

    document.querySelectorAll(".readBtn").forEach(button => {

        button.innerHTML = "Read";

        button.disabled = true;

    });

    updateCount();

});

// ==========================================
// START
// ==========================================

updateCount();

checkEmpty();
