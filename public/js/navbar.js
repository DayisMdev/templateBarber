const openNavbar = document.getElementById('openNavbar');
const navbar = document.querySelector(".header__nav");

openNavbar.addEventListener("click", (e)=> {
    navbar.classList.add('openNavbarOn');
})

document.addEventListener("click", (e) => {
  if (!navbar.contains(e.target) && !openNavbar.contains(e.target)) {
    navbar.classList.remove("openNavbarOn");
  }
});
