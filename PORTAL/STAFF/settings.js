// ==========================================
// SETTINGS PAGE
// ==========================================

// Elements
const profileImage = document.getElementById("profileImage");
const profilePreview = document.getElementById("profilePreview");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");

const currentPassword = document.getElementById("currentPassword");
const newPassword = document.getElementById("newPassword");
const confirmPassword = document.getElementById("confirmPassword");

const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

const saveButtons = [
document.getElementById("saveSettings"),
document.getElementById("saveBottom")
];

const resetButton = document.getElementById("resetSettings");

// ==========================================
// PROFILE IMAGE PREVIEW
// ==========================================

profileImage.addEventListener("change", function () {

const file = this.files[0];

if(file){

const reader = new FileReader();

reader.onload = function(e){

profilePreview.src = e.target.result;

localStorage.setItem("profileImage", e.target.result);

}

reader.readAsDataURL(file);

}

});

// ==========================================
// LOAD PROFILE IMAGE
// ==========================================

const savedImage = localStorage.getItem("profileImage");

if(savedImage){

profilePreview.src = savedImage;

}

// ==========================================
// PASSWORD STRENGTH
// ==========================================

newPassword.addEventListener("input", function(){

const password = this.value;

let strength = 0;

if(password.length >= 8) strength++;

if(/[A-Z]/.test(password)) strength++;

if(/[0-9]/.test(password)) strength++;

if(/[^A-Za-z0-9]/.test(password)) strength++;

switch(strength){

case 0:

strengthBar.style.width="0%";
strengthText.innerHTML="Password Strength";
break;

case 1:

strengthBar.style.width="25%";
strengthBar.style.background="#dc2626";
strengthText.innerHTML="Weak";
break;

case 2:

strengthBar.style.width="50%";
strengthBar.style.background="#f59e0b";
strengthText.innerHTML="Fair";
break;

case 3:

strengthBar.style.width="75%";
strengthBar.style.background="#3b82f6";
strengthText.innerHTML="Good";
break;

case 4:

strengthBar.style.width="100%";
strengthBar.style.background="#16a34a";
strengthText.innerHTML="Strong";
break;

}

});
// ==========================================
// SAVE SETTINGS
// ==========================================

function saveSettings(){

if(newPassword.value !== confirmPassword.value){

alert("Passwords do not match!");

return;

}

const settings={

fullName:fullName.value,
email:email.value,
phone:phone.value,

emailNotify:document.getElementById("emailNotify").checked,
smsNotify:document.getElementById("smsNotify").checked,
appNotify:document.getElementById("appNotify").checked,
approvalNotify:document.getElementById("approvalNotify").checked,

darkMode:document.getElementById("darkMode").checked,

language:document.getElementById("language").value,
timezone:document.getElementById("timezone").value,
logout:document.getElementById("logout").value,

themeColor:getComputedStyle(document.documentElement)
.getPropertyValue("--primary").trim()

};

localStorage.setItem(
"staffSettings",
JSON.stringify(settings)
);

alert("✅ Settings saved successfully!");

}

saveButtons.forEach(button=>{

button.addEventListener("click",saveSettings);

});

// ==========================================
// LOAD SETTINGS
// ==========================================

const saved=JSON.parse(localStorage.getItem("staffSettings"));

if(saved){

fullName.value=saved.fullName||"";
email.value=saved.email||"";
phone.value=saved.phone||"";

document.getElementById("emailNotify").checked=saved.emailNotify;
document.getElementById("smsNotify").checked=saved.smsNotify;
document.getElementById("appNotify").checked=saved.appNotify;
document.getElementById("approvalNotify").checked=saved.approvalNotify;

document.getElementById("language").value=saved.language;
document.getElementById("timezone").value=saved.timezone;
document.getElementById("logout").value=saved.logout;

if(saved.darkMode){

document.body.classList.add("dark");

document.getElementById("darkMode").checked=true;

}

if(saved.themeColor){

document.documentElement.style.setProperty(
"--primary",
saved.themeColor
);

}

}

// ==========================================
// DARK MODE
// ==========================================

document.getElementById("darkMode")
.addEventListener("change",function(){

if(this.checked){

document.body.classList.add("dark");

}else{

document.body.classList.remove("dark");

}

});

// ==========================================
// THEME COLORS
// ==========================================

document.querySelectorAll(".theme").forEach(button=>{

button.addEventListener("click",function(){

const color=this.dataset.color;

document.documentElement.style.setProperty(
"--primary",
color
);

});

});

// ==========================================
// RESET
// ==========================================

resetButton.addEventListener("click",function(){

if(confirm("Reset all settings?")){

localStorage.removeItem("staffSettings");
localStorage.removeItem("profileImage");

location.reload();

}

});