const passwordInput = document.getElementById("password");
const strengthText = document.getElementById("strength");

passwordInput.addEventListener("input", () => {
  const value = passwordInput.value;

  if (value.length < 6) {
    strengthText.textContent = "Weak password";
    strengthText.style.color = "red";
  } else if (value.length < 8) {
    strengthText.textContent = "Medium password";
    strengthText.style.color = "orange";
  } else {
    strengthText.textContent = "Strong password";
    strengthText.style.color = "green";
  }
});
