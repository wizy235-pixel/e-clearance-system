const toggle = document.getElementById("themeToggle");

if(localStorage.getItem("theme")=="dark"){

document.body.classList.add("dark");

if(toggle){

toggle.checked=true;

}

}

if(toggle){

toggle.addEventListener("change",()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

localStorage.setItem("theme","dark");

}else{

localStorage.setItem("theme","light");

}

});

}