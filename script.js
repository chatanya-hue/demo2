// simple navbar shadow effect

const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {

  if(window.scrollY > 20){
    nav.style.boxShadow = "0 5px 20px rgba(0,0,0,0.1)";
  }
  else{
    nav.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)";
  }

});