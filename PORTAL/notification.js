/* ===========================
NOTIFICATION ELEMENTS
=========================== */

const notifications = document.querySelectorAll(".notification-card");
const searchInput = document.getElementById("searchNotification");
const filters = document.querySelectorAll(".filter");
const emptyState = document.getElementById("emptyState");
const badge = document.getElementById("notificationCount");

const markAllBtn = document.getElementById("markAllRead");

const modal = document.getElementById("notificationModal");
const settingsBtn = document.getElementById("notificationSettings");
const closeModal = document.getElementById("closeModal");
const saveSettings = document.getElementById("saveSettings");

/* ===========================
SEARCH
=========================== */

searchInput.addEventListener("keyup", () => {

const value = searchInput.value.toLowerCase();

let visible = 0;

notifications.forEach(card=>{

const text = card.innerText.toLowerCase();

if(text.includes(value)){

card.style.display="flex";

visible++;

}else{

card.style.display="none";

}

});

emptyState.style.display = visible===0 ? "flex":"none";

});

/* ===========================
FILTER
=========================== */

filters.forEach(button=>{

button.addEventListener("click",()=>{

filters.forEach(btn=>btn.classList.remove("active"));

button.classList.add("active");

const filter = button.dataset.filter;

let visible = 0;

notifications.forEach(card=>{

if(filter==="all"){

card.style.display="flex";

visible++;

return;

}

if(filter==="unread"){

if(card.classList.contains("unread")){

card.style.display="flex";

visible++;

}else{

card.style.display="none";

}

return;

}

if(card.classList.contains(filter)){

card.style.display="flex";

visible++;

}else{

card.style.display="none";

}

});

emptyState.style.display = visible===0 ? "flex":"none";

});

});
/* ===========================
MARK ONE AS READ
=========================== */

const readButtons = document.querySelectorAll(".readBtn");

readButtons.forEach(button=>{

button.addEventListener("click",()=>{

const card = button.closest(".notification-card");

card.classList.remove("unread");

button.innerHTML="✓ Read";
button.disabled=true;

updateBadge();

});

});

/* ===========================
MARK ALL AS READ
=========================== */

markAllBtn.addEventListener("click",()=>{

notifications.forEach(card=>{

card.classList.remove("unread");

});

readButtons.forEach(button=>{

button.innerHTML="✓ Read";
button.disabled=true;

});

updateBadge();

});

/* ===========================
UPDATE BADGE
=========================== */

function updateBadge(){

const unread=document.querySelectorAll(".notification-card.unread").length;

badge.textContent=unread;

if(unread===0){

badge.style.display="none";

}else{

badge.style.display="inline-block";

}

}

/* ===========================
SETTINGS MODAL
=========================== */

settingsBtn.addEventListener("click",()=>{

modal.style.display="flex";

});

closeModal.addEventListener("click",()=>{

modal.style.display="none";

});

window.addEventListener("click",(e)=>{

if(e.target===modal){

modal.style.display="none";

}

});

/* ===========================
SAVE SETTINGS
=========================== */

saveSettings.addEventListener("click",()=>{

const settings={

email:document.getElementById("emailNotify").checked,

app:document.getElementById("appNotify").checked,

deadline:document.getElementById("deadlineNotify").checked,

payment:document.getElementById("paymentNotify").checked,

approval:document.getElementById("approvalNotify").checked,

announcement:document.getElementById("announcementNotify").checked

};

localStorage.setItem(

"studentNotificationSettings",

JSON.stringify(settings)

);

alert("Notification settings saved successfully!");

modal.style.display="none";

});

/* ===========================
LOAD SETTINGS
=========================== */

const savedSettings=localStorage.getItem("studentNotificationSettings");

if(savedSettings){

const settings=JSON.parse(savedSettings);

document.getElementById("emailNotify").checked=settings.email;

document.getElementById("appNotify").checked=settings.app;

document.getElementById("deadlineNotify").checked=settings.deadline;

document.getElementById("paymentNotify").checked=settings.payment;

document.getElementById("approvalNotify").checked=settings.approval;

document.getElementById("announcementNotify").checked=settings.announcement;

}

/* ===========================
INITIALIZE
=========================== */

updateBadge();
/* ===========================
LOGOUT
=========================== */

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