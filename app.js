const button = document.querySelector(".bar button");
const nav = document.querySelector("#nav");
function menu(open) {
  nav.classList.toggle("open", open);
  button.setAttribute("aria-expanded", String(open));
}
button.addEventListener("click", () => menu(!nav.classList.contains("open")));
document.addEventListener("click", (e) => {
  if (!button.contains(e.target)) menu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    menu(false);
    button.focus();
  }
});
