// ==============================
// COMMON USER DATA
// ==============================

const savedSettings = JSON.parse(localStorage.getItem("staffSettings"));

const savedImage = localStorage.getItem("profileImage");

// Update profile picture everywhere
document.querySelectorAll(".userProfileImage").forEach(img=>{

if(savedImage){

img.src = savedImage;

}

});

// Update user name everywhere
document.querySelectorAll(".userFullName").forEach(name=>{

if(savedSettings && savedSettings.fullName){

name.textContent = savedSettings.fullName;

}

});

// Update email everywhere
document.querySelectorAll(".userEmail").forEach(email=>{

if(savedSettings && savedSettings.email){

email.textContent = savedSettings.email;

}

});