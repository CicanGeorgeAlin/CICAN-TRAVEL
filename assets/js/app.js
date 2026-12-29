const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");
if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("open", !isOpen);
  });
  navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("open");
  }));
}
const searchForm = document.querySelector("#destination-search");
const destinationInput = document.querySelector("#destination");
const feedback = document.querySelector("#search-feedback");
if (searchForm && destinationInput && feedback) {
  searchForm.addEventListener("submit", event => {
    event.preventDefault();
    const destination = destinationInput.value.trim();
    feedback.textContent = destination
      ? "Destination discovery is coming soon. We're preparing verified guides and partner links."
      : "Enter a destination to begin exploring.";
    if (!destination) destinationInput.focus();
  });
}
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();