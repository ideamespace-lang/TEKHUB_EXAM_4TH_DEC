const btn = document.querySelector(".hamburger");
const menu = document.querySelector("#menu");

btn.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  btn.classList.toggle("active", isOpen);
  btn.setAttribute("aria-expanded", String(isOpen));
});
