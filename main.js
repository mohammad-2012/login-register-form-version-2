// Elements Selection
// Selecting all step buttons
const stepBtns = document.querySelectorAll(".step-btn");
// Selecting the Next button
const nextBtn = document.querySelector("#next-btn");
// Selecting all eye buttons for password visibility toggle
const eyeBtns = document.querySelectorAll(".eye-btn");

// Selecting all form containers
const formSteps = document.querySelectorAll(".form-step");
const stepOneContainer = document.querySelector(".step-one-container");
const stepTwoContainer = document.querySelector(".step-two-container");
const stepThreeContainer = document.querySelector(".step-three-container");
const stepFourContainer = document.querySelector(".step-four-container");

// Selecting individual step buttons
const stepOneBtn = document.querySelector(".step-one-btn");
const stepTwoBtn = document.querySelector(".step-two-btn");
const stepThreeBtn = document.querySelector(".step-three-btn");
const stepFourBtn = document.querySelector(".step-four-btn");

// Step progress elements
const currentStepEl = document.querySelector(".current-step");
const totalStepsEl = document.querySelector(".total-steps");
const successMessage = document.querySelector(".success-message");
const resetBtn = document.querySelector(".reset-btn");

// First Form Elements
// Selecting the first form and its inputs/alerts
const nameInput = document.querySelector(".name-input");
const lastNameInput = document.querySelector(".last-name-input");
const firstNameAlert = document.querySelector("#first-name-alert");
const lastNameAlert = document.querySelector("#last-name-alert");

// Second Form Elements
// Selecting the second form and its inputs/alerts
const emailInput = document.querySelector(".email-input");
const passwordInput = document.querySelector(".password-input");
const emailAlert = document.querySelector("#email-alert");
const passwordAlert = document.querySelector("#password-alert");

// Third Form Elements
// Selecting the third form and its inputs/alerts
const mobileNumberInput = document.querySelector(".mobile-number-input");
const mobileNumberInputAlert = document.querySelector(
  "#mobile-number-input-alert"
);

// Fourth Form Elements
// Selecting the fourth form and its inputs/alerts
const postalCodeInput = document.querySelector(".postal-code-input");
const postalCodeInputAlert = document.querySelector("#postal-code-input-alert");

// PASSWORD VISIBILITY TOGGLE
eyeBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    // Get the input field (password field)
    const inputField = btn.closest(".input-field");
    const input = inputField.querySelector(
      '.form-input[type="password"], .form-input[type="text"]'
    );

    if (input.type === "password") {
      // Change input type to text to show password
      input.type = "text";
      btn.querySelector("i").classList.replace("fa-eye", "fa-eye-slash");
    } else {
      // Change input type back to password
      input.type = "password";
      btn.querySelector("i").classList.replace("fa-eye-slash", "fa-eye");
    }
  });
});

// STEP BUTTONS NAVIGATION
stepBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    let index = btn.dataset.index;

    // Remove active class from all step buttons
    stepBtns.forEach((btn) => btn.classList.remove("active"));
    // Add active class to the clicked button
    btn.classList.add("active");

    // Hide all form steps
    formSteps.forEach((step) => step.classList.remove("active"));

    // Show step corresponding to clicked button
    if (index == 1) {
      stepOneContainer.classList.add("active");
      currentStepEl.textContent = "1";
    } else if (index == 2) {
      stepTwoContainer.classList.add("active");
      currentStepEl.textContent = "2";
    } else if (index == 3) {
      stepThreeContainer.classList.add("active");
      currentStepEl.textContent = "3";
    } else if (index == 4) {
      stepFourContainer.classList.add("active");
      currentStepEl.textContent = "4";
    }
  });
});

// FIRST FORM VALIDATION
nameInput.addEventListener("input", () => {
  let inputValue = nameInput.value.trim();
  if (inputValue.length === 0) {
    nameInput.classList.add("wrong-input");
    firstNameAlert.classList.remove("text-correct");
    firstNameAlert.classList.add("wrong-text-alert");
  } else {
    nameInput.classList.remove("wrong-input");
    firstNameAlert.classList.remove("wrong-text-alert");
    firstNameAlert.classList.add("text-correct");
  }
});

lastNameInput.addEventListener("input", () => {
  let lastNameValue = lastNameInput.value.trim();
  if (lastNameValue.length < 3) {
    lastNameInput.classList.add("wrong-input");
    lastNameAlert.classList.remove("text-correct");
    lastNameAlert.classList.add("wrong-text-alert");
  } else {
    lastNameInput.classList.remove("wrong-input");
    lastNameAlert.classList.add("text-correct");
    lastNameAlert.classList.remove("wrong-text-alert");
  }
});

// Function to validate first form before next step
function validateFirstForm() {
  let nameValue = nameInput.value.trim();
  if (nameValue.length === 0) {
    nameInput.classList.add("wrong-input");
    firstNameAlert.classList.remove("text-correct");
    firstNameAlert.classList.add("wrong-text-alert");
    return false;
  }
  let lastNameValue = lastNameInput.value.trim();
  if (lastNameValue.length < 3) {
    lastNameInput.classList.add("wrong-input");
    lastNameAlert.classList.remove("text-correct");
    lastNameAlert.classList.add("wrong-text-alert");
    return false;
  }
  return true;
}

// SECOND FORM VALIDATION
emailInput.addEventListener("input", () => {
  const emailFormat =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  if (!emailInput.value.match(emailFormat)) {
    emailInput.classList.add("wrong-input");
    emailAlert.classList.add("wrong-text-alert");
    emailAlert.classList.remove("text-correct");
  } else {
    emailInput.classList.remove("wrong-input");
    emailAlert.classList.remove("wrong-text-alert");
    emailAlert.classList.add("text-correct");
  }
});

passwordInput.addEventListener("input", () => {
  let passwordValue = passwordInput.value.trim();
  if (passwordValue.length < 6) {
    passwordInput.classList.add("wrong-input");
    passwordAlert.classList.add("wrong-text-alert");
    passwordAlert.classList.remove("text-correct");
  } else {
    passwordInput.classList.remove("wrong-input");
    passwordAlert.classList.remove("wrong-text-alert");
    passwordAlert.classList.add("text-correct");
  }
});

// Function to validate second form before next step
function validateSecondForm() {
  const emailFormat =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  if (!emailInput.value.match(emailFormat)) {
    emailInput.classList.add("wrong-input");
    emailAlert.classList.add("wrong-text-alert");
    emailAlert.classList.remove("text-correct");
    return false;
  }

  let passwordValue = passwordInput.value.trim();
  if (passwordValue.length < 6) {
    passwordInput.classList.add("wrong-input");
    passwordAlert.classList.add("wrong-text-alert");
    passwordAlert.classList.remove("text-correct");
    return false;
  }
  return true;
}

// THIRD FORM VALIDATION
mobileNumberInput.addEventListener("input", () => {
  if (mobileNumberInput.value.length !== 11) {
    mobileNumberInputAlert.classList.add("wrong-text-alert");
    mobileNumberInput.classList.add("wrong-input");
    mobileNumberInputAlert.classList.remove("text-correct");
  } else if (mobileNumberInput.value.length === 11) {
    mobileNumberInputAlert.classList.remove("wrong-text-alert");
    mobileNumberInput.classList.remove("wrong-input");
    mobileNumberInputAlert.classList.add("text-correct");
  }
});

// Function to validate third form before next step
function validateThirdForm() {
  if (mobileNumberInput.value.length !== 11) {
    mobileNumberInputAlert.classList.add("wrong-text-alert");
    mobileNumberInput.classList.add("wrong-input");
    mobileNumberInputAlert.classList.remove("text-correct");
    return false;
  }
  return true;
}

// FOURTH FORM VALIDATION
postalCodeInput.addEventListener("input", () => {
  if (postalCodeInput.value.length !== 10) {
    postalCodeInput.classList.add("wrong-input");
    postalCodeInputAlert.classList.add("wrong-text-alert");
    postalCodeInputAlert.classList.remove("text-correct");
  } else {
    postalCodeInput.classList.remove("wrong-input");
    postalCodeInputAlert.classList.remove("wrong-text-alert");
    postalCodeInputAlert.classList.add("text-correct");
  }
});

// Function to validate fourth form before next step
function validateFourthForm() {
  if (postalCodeInput.value.length !== 10) {
    postalCodeInput.classList.add("wrong-input");
    postalCodeInputAlert.classList.add("wrong-text-alert");
    postalCodeInputAlert.classList.remove("text-correct");
    return false;
  }
  return true;
}

// NEXT BUTTON LOGIC
nextBtn.addEventListener("click", (e) => {
  e.preventDefault();

  if (stepOneContainer.classList.contains("active")) {
    if (!validateFirstForm()) {
      return;
    } else {
      // Move to step 2
      stepOneContainer.classList.remove("active");
      stepTwoContainer.classList.add("active");

      stepOneBtn.classList.replace("active", "done");
      stepTwoBtn.classList.add("active");
      currentStepEl.textContent = "2";

      // Update step connectors
      updateStepConnectors();
    }
  } else if (stepTwoContainer.classList.contains("active")) {
    if (!validateSecondForm()) {
      return;
    } else {
      // Move to step 3
      stepTwoContainer.classList.remove("active");
      stepThreeContainer.classList.add("active");

      stepTwoBtn.classList.replace("active", "done");
      stepThreeBtn.classList.add("active");
      currentStepEl.textContent = "3";

      // Update step connectors
      updateStepConnectors();
    }
  } else if (stepThreeContainer.classList.contains("active")) {
    if (!validateThirdForm()) {
      return;
    } else {
      // Move to step 4
      stepThreeContainer.classList.remove("active");
      stepFourContainer.classList.add("active");

      stepThreeBtn.classList.replace("active", "done");
      stepFourBtn.classList.add("active");
      currentStepEl.textContent = "4";

      // Update step connectors
      updateStepConnectors();

      // Change button text to "Submit"
      nextBtn.querySelector(".btn-text").textContent = "Submit";
    }
  } else if (stepFourContainer.classList.contains("active")) {
    if (!validateFourthForm()) {
      return;
    } else {
      // Show success message
      formSteps.forEach((step) => step.classList.remove("active"));
      successMessage.classList.add("active");
      nextBtn.style.display = "none";

      // Update step connectors
      document.querySelectorAll(".step-connector").forEach((connector) => {
        connector.classList.add("active");
      });
      stepFourBtn.classList.replace("active", "done");
    }
  }
});

// Function to update step connectors
function updateStepConnectors() {
  const stepConnectors = document.querySelectorAll(".step-connector");
  stepConnectors.forEach((connector, index) => {
    if (index < parseInt(currentStepEl.textContent) - 1) {
      connector.classList.add("active");
    } else {
      connector.classList.remove("active");
    }
  });
}

// RESET BUTTON FUNCTIONALITY
resetBtn.addEventListener("click", () => {
  // Hide success message
  successMessage.classList.remove("active");

  // Show first step
  formSteps.forEach((step) => step.classList.remove("active"));
  stepOneContainer.classList.add("active");

  // Reset step buttons
  stepBtns.forEach((btn) => {
    btn.classList.remove("done");
    btn.classList.remove("active");
  });
  stepOneBtn.classList.add("active");

  // Reset step indicators
  document.querySelectorAll(".step-connector").forEach((connector) => {
    connector.classList.remove("active");
  });

  // Reset inputs and validation
  clearAllForms();

  // Reset next button
  nextBtn.style.display = "flex";
  nextBtn.querySelector(".btn-text").textContent = "Continue";
  currentStepEl.textContent = "1";
});

// Function to clear all form inputs
function clearAllForms() {
  // Clear first form
  nameInput.value = "";
  lastNameInput.value = "";
  nameInput.classList.remove("wrong-input");
  lastNameInput.classList.remove("wrong-input");
  firstNameAlert.classList.remove("text-correct", "wrong-text-alert");
  lastNameAlert.classList.remove("text-correct", "wrong-text-alert");

  // Clear second form
  emailInput.value = "";
  passwordInput.value = "";
  passwordInput.type = "password"; // Reset to password type
  emailInput.classList.remove("wrong-input");
  passwordInput.classList.remove("wrong-input");
  emailAlert.classList.remove("text-correct", "wrong-text-alert");
  passwordAlert.classList.remove("text-correct", "wrong-text-alert");

  // Reset eye icons
  eyeBtns.forEach((btn) => {
    btn.querySelector("i").classList.replace("fa-eye-slash", "fa-eye");
  });

  // Clear third form
  mobileNumberInput.value = "";
  mobileNumberInput.classList.remove("wrong-input");
  mobileNumberInputAlert.classList.remove("text-correct", "wrong-text-alert");

  // Clear fourth form
  postalCodeInput.value = "";
  postalCodeInput.classList.remove("wrong-input");
  postalCodeInputAlert.classList.remove("text-correct", "wrong-text-alert");
}

// Initialize total steps display
totalStepsEl.textContent = "4";

// Initialize step connectors
updateStepConnectors();

// Initial update of step connectors (make first one active)
document.querySelector(".step-connector").classList.add("active");
