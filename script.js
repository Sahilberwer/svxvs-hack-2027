
// SVXVS HACK 2027 — Website Interactions

document.addEventListener("DOMContentLoaded", () => {

  // FAQ: Keep only one question open at a time
  const faqItems = document.querySelectorAll(".faq details");

  faqItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (item.open) {
        faqItems.forEach((otherItem) => {
          if (otherItem !== item) {
            otherItem.open = false;
          }
        });
      }
    });
  });

  // Registration button
  const registrationLink = document.getElementById("registration-link");

  if (registrationLink) {
    registrationLink.addEventListener("click", (event) => {
      if (
        registrationLink.getAttribute("href") === "#" ||
        !registrationLink.getAttribute("href")
      ) {
        event.preventDefault();
        alert("Registration link will be announced soon. Stay connected with SVXVS HACK 2027!");
      }
    });
  }

  console.log("SVXVS HACK 2027 website initialized successfully.");

});
