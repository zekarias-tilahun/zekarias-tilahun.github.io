const menu = document.querySelector("nav button");
const navigation = document.querySelector("#navigation");

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
}

menu.hidden = false;
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
navigation.addEventListener("click", () => setMenu(false));
document.addEventListener("click", event => {
  if (!event.target.closest("nav")) setMenu(false);
});
document.addEventListener("focusin", event => {
  if (!event.target.closest("nav")) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
