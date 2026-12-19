(() => {
    const isStaff = /\/STAFF\//i.test(window.location.pathname);
    const currentPage = window.location.pathname.split("/").pop().toLowerCase();
    const primaryItems = isStaff
        ? [
            { label: "Dashboard", href: "staffdashboard.html", icon: "fa-house" },
            { label: "Requests", href: "pendingrequests.html", icon: "fa-file-circle-check" },
            { label: "Students", href: "students.html", icon: "fa-user-graduate" }
        ]
        : [
            { label: "Dashboard", href: "dashboard.html", icon: "fa-house" },
            { label: "Clearance", href: "clearance.html", icon: "fa-file-circle-check" },
            { label: "Profile", href: "profile.html", icon: "fa-user" }
        ];
    const moreItems = isStaff
        ? [
            { label: "Departments", href: "departments.html", icon: "fa-building" },
            { label: "Reports", href: "reports.html", icon: "fa-chart-column" },
            { label: "Notifications", href: "notifications.html", icon: "fa-bell" },
            { label: "Settings", href: "settings.html", icon: "fa-gear" },
            { label: "Logout", href: "../../index.html", icon: "fa-right-from-bracket", logout: true }
        ]
        : [
            { label: "Notifications", href: "notifications.html", icon: "fa-bell" },
            { label: "Settings", href: "settings.html", icon: "fa-gear" },
            { label: "Edit profile", href: "editprofile.html", icon: "fa-user-pen" },
            { label: "Back to website", href: "../index.html", icon: "fa-arrow-left" },
            { label: "Logout", href: "../index.html", icon: "fa-right-from-bracket", logout: true }
        ];
    const navigation = document.createElement("nav");
    navigation.className = "mobile-navigation";
    navigation.setAttribute("aria-label", isStaff ? "Staff mobile navigation" : "Student mobile navigation");

    function createLink(item) {
        const link = document.createElement("a");
        link.className = "mobile-navigation__item";
        link.href = item.href;
        link.innerHTML = `<i class="fa-solid ${item.icon}" aria-hidden="true"></i><span>${item.label}</span>`;
        if (item.logout) {
            link.dataset.mobileLogout = "true";
        }

        if (currentPage === item.href.toLowerCase()) {
            link.classList.add("is-active");
            link.setAttribute("aria-current", "page");
        }

        return link;
    }

    primaryItems.forEach(item => navigation.appendChild(createLink(item)));

    const more = document.createElement("div");
    more.className = "mobile-navigation__more";

    const moreButton = document.createElement("button");
    moreButton.className = "mobile-navigation__item mobile-navigation__more-button";
    moreButton.type = "button";
    moreButton.setAttribute("aria-expanded", "false");
    moreButton.setAttribute("aria-haspopup", "true");
    moreButton.setAttribute("aria-label", "More navigation options");
    moreButton.setAttribute("aria-controls", "mobile-navigation-more");
    moreButton.innerHTML = '<i class="fa-solid fa-ellipsis" aria-hidden="true"></i><span>More</span>';

    const moreMenu = document.createElement("div");
    moreMenu.className = "mobile-navigation__menu";
    moreMenu.id = "mobile-navigation-more";
    moreMenu.hidden = true;

    moreItems.forEach(item => {
        const link = createLink(item);
        link.classList.add("mobile-navigation__menu-item");
        moreMenu.appendChild(link);

        if (currentPage === item.href.toLowerCase()) {
            moreButton.classList.add("is-active");
        }
    });

    more.append(moreButton, moreMenu);
    navigation.appendChild(more);
    document.body.appendChild(navigation);
    document.body.classList.add(isStaff ? "staff-mobile-experience" : "student-mobile-experience");

    function closeMoreMenu(returnFocus) {
        moreMenu.hidden = true;
        moreButton.setAttribute("aria-expanded", "false");
        if (returnFocus) {
            moreButton.focus();
        }
    }

    moreButton.addEventListener("click", () => {
        const isExpanded = moreButton.getAttribute("aria-expanded") === "true";
        moreButton.setAttribute("aria-expanded", String(!isExpanded));
        moreMenu.hidden = isExpanded;
    });

    document.addEventListener("click", event => {
        if (!more.contains(event.target)) {
            closeMoreMenu(false);
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && !moreMenu.hidden) {
            closeMoreMenu(true);
        }
    });

    navigation.addEventListener("click", event => {
        const logoutLink = event.target instanceof Element
            ? event.target.closest("[data-mobile-logout]")
            : null;
        if (!logoutLink) {
            return;
        }

        event.preventDefault();
        if (window.confirm("Are you sure you want to logout?")) {
            window.localStorage.removeItem("loggedInUser");
            window.localStorage.removeItem("userRole");
            window.location.href = logoutLink.href;
        }
    });

    let previousY = window.scrollY;
    let directionStartY = previousY;
    let scrollIdleTimer;
    const mobileViewport = window.matchMedia("(max-width: 768px)");

    function revealNavigation() {
        navigation.classList.remove("is-hidden");
    }

    function hideNavigation() {
        navigation.classList.add("is-hidden");
        closeMoreMenu(false);
    }

    function handleScroll() {
        const currentY = Math.max(0, window.scrollY);
        const delta = currentY - previousY;
        previousY = currentY;

        if (currentY <= 72) {
            directionStartY = currentY;
            revealNavigation();
        } else if (Math.sign(delta) !== Math.sign(currentY - directionStartY)) {
            directionStartY = currentY;
        } else if (Math.abs(currentY - directionStartY) >= 10) {
            if (currentY > directionStartY) {
                hideNavigation();
            } else {
                revealNavigation();
            }
            directionStartY = currentY;
        }

        window.clearTimeout(scrollIdleTimer);
        scrollIdleTimer = window.setTimeout(revealNavigation, 1800);
    }

    function updateScrollBehavior(event) {
        if (event.matches) {
            previousY = window.scrollY;
            directionStartY = previousY;
            revealNavigation();
            window.addEventListener("scroll", handleScroll, { passive: true });
            return;
        }

        window.removeEventListener("scroll", handleScroll);
        window.clearTimeout(scrollIdleTimer);
        closeMoreMenu(false);
        revealNavigation();
    }

    if (mobileViewport.matches) {
        updateScrollBehavior(mobileViewport);
    }

    if (typeof mobileViewport.addEventListener === "function") {
        mobileViewport.addEventListener("change", updateScrollBehavior);
    } else {
        mobileViewport.addListener(updateScrollBehavior);
    }
})();
