// MOBILE NAVBAR
const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
if(menu && nav){
  menu.addEventListener("click", function(){
    nav.classList.toggle("show");
  });
}

