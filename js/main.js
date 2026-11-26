const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", () => {
  burger.classList.toggle("active");
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    burger.classList.remove("active");
    nav.classList.remove("open");
  });
});

// cart
let cartCount = 0;
document.querySelectorAll(".card .btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    cartCount++;
    btn.textContent = "Додано";
    console.log(`Книжка "${btn.dataset.title}" в кошику. Всього: ${cartCount}`);
  });
});

document.getElementById("orderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Дякуємо! Ми зателефонуємо для підтвердження замовлення.");
  e.target.reset();
});

// login window (LR4 task 10)
const modal = document.getElementById("loginModal");
const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passInput = document.getElementById("password");
const emailError = document.getElementById("emailError");
const passError = document.getElementById("passError");
const loginOk = document.getElementById("loginOk");

document.getElementById("loginBtn").addEventListener("click", (e) => {
  e.preventDefault();
  modal.classList.add("open");
});

if (location.hash === "#login") {
  modal.classList.add("open");
}

document.getElementById("closeModal").addEventListener("click", () => {
  modal.classList.remove("open");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("open");
});

function checkEmail(value) {
  const re = /^[\w.-]+@[\w-]+\.[a-z]{2,}$/i;
  if (value === "") return "Введіть email";
  if (!re.test(value)) return "Некоректний email";
  return "";
}

function checkPassword(value) {
  if (value === "") return "Введіть пароль";
  if (value.length < 6) return "Пароль має бути не менше 6 символів";
  if (!/\d/.test(value)) return "Пароль має містити хоча б одну цифру";
  return "";
}

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const emailMsg = checkEmail(emailInput.value.trim());
  const passMsg = checkPassword(passInput.value);

  emailError.textContent = emailMsg;
  passError.textContent = passMsg;
  loginOk.textContent = "";

  if (emailMsg === "" && passMsg === "") {
    loginOk.textContent = `Вітаємо, ${emailInput.value.split("@")[0]}!`;
    loginForm.reset();
  }
});
