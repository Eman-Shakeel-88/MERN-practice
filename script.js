// Open or close the small-screen navigation menu.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#nav-links");

menuButton.addEventListener("click", () => {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isExpanded));
  menuButton.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navigation.classList.toggle("is-open", !isExpanded);
});

// Close the menu after choosing a link.
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
    navigation.classList.remove("is-open");
  }
});

// Check the form fields in the browser and show a practice confirmation.
const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.classList.remove("error");

  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    formMessage.textContent = "Please check that all fields are filled in correctly.";
    formMessage.classList.add("error");
    return;
  }

  formMessage.textContent = `Thanks, ${contactForm.elements.name.value.trim()}! Your form looks good.`;
  contactForm.reset();
});
