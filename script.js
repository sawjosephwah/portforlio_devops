const openBtn = document.getElementById("open-menu-btn");
const closeBtn = document.getElementById("close-menu-btn");
const drawer = document.getElementById("mobile-drawer");
const backdrop = document.getElementById("drawer-backdrop");
const mobileLinks = document.querySelectorAll(".mobile-nav-link");

function openDrawer() {
  drawer.classList.remove("-translate-x-full");
  drawer.setAttribute("aria-hidden", "false");
  openBtn.setAttribute("aria-expanded", "true");
  backdrop.classList.remove("opacity-0", "pointer-events-none");
  document.body.classList.add("overflow-hidden");
}

function closeDrawer() {
  drawer.classList.add("-translate-x-full");
  drawer.setAttribute("aria-hidden", "true");
  openBtn.setAttribute("aria-expanded", "false");
  backdrop.classList.add("opacity-0", "pointer-events-none");
  document.body.classList.remove("overflow-hidden");
}

openBtn.addEventListener("click", openDrawer);
closeBtn.addEventListener("click", closeDrawer);
backdrop.addEventListener("click", closeDrawer);
mobileLinks.forEach((link) => link.addEventListener("click", closeDrawer));

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !drawer.classList.contains("-translate-x-full")) {
    closeDrawer();
  }
});
