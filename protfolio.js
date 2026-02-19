const menuIcon = document.getElementById("menuIcon");
const navMenu = document.querySelector(".menu");

menuIcon.onclick = () => {
  navMenu.classList.toggle("active");
};

document.querySelectorAll("header a").forEach((link) => {
  link.onclick = () => navMenu.classList.remove("active");
});
