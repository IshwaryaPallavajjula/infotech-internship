const menuIcon = document.getElementById("menuIcon");
const mobileMenu = document.getElementById("mobileMenu");

menuIcon.addEventListener("click", () => {
  mobileMenu.classList.toggle("active");
});

document.addEventListener("click", (event) => {
  const clickedInside =
    mobileMenu.contains(event.target) || menuIcon.contains(event.target);

  if (!clickedInside) {
    mobileMenu.classList.remove("active");
  }
});