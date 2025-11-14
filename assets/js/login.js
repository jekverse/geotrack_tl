const toggleEye = document.querySelector("#toggleEye");
const passwordInput = document.querySelector("#kata_sandi");
toggleEye.addEventListener("click", function () {
  const icon = this.querySelector("i");
  const type = passwordInput.type === "password" ? "text" : "password";
  passwordInput.type = type;
  icon.classList.toggle("bi-eye");
  icon.classList.toggle("bi-eye-slash");
});
