const form = document.getElementById("newsletter-form");
const emailInput = document.getElementById("email-input");
const errorMessage = document.querySelector(".valid");

const mainCard = document.getElementById("main-card");
const successCard = document.getElementById("success-card");
const userEmailSpan = document.getElementById("user-email");
const dismissBtn = document.getElementById("dismiss-btn");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const emailValue = emailInput.value.trim();
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (!emailRegex.test(emailValue)) {
    errorMessage.classList.add("error");
    errorMessage.classList.remove("valid");
    emailInput.classList.add("error-state-input");
  } else {
    errorMessage.classList.add("valid");
    errorMessage.classList.remove("error");
    emailInput.classList.remove("error-state-input");
    userEmailSpan.textContent = emailValue;
    mainCard.classList.add("hidden");
    successCard.classList.remove("hidden");
  }
});

dismissBtn.addEventListener("click", function () {
  form.reset();
  successCard.classList.add("hidden");
  mainCard.classList.remove("hidden");
});