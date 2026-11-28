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

// login and registration (LR4 task 10)
const modal = document.getElementById("loginModal");
const loginBtn = document.getElementById("loginBtn");
const loginForm = document.getElementById("loginForm");
const regForm = document.getElementById("regForm");

function getUsers() {
  return JSON.parse(localStorage.getItem("users") || "[]");
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem("currentUser") || "null");
}

function showLogin() {
  regForm.classList.add("hidden");
  loginForm.classList.remove("hidden");
}

function showRegister() {
  loginForm.classList.add("hidden");
  regForm.classList.remove("hidden");
}

function openModal() {
  showLogin();
  modal.classList.add("open");
}

function closeModal() {
  modal.classList.remove("open");
  loginForm.reset();
  regForm.reset();
  modal.querySelectorAll(".error").forEach((el) => (el.textContent = ""));
}

function updateHeader() {
  const user = getCurrentUser();
  if (user) {
    loginBtn.textContent = `${user.name} (Вийти)`;
  } else {
    loginBtn.textContent = "Увійти";
  }
}

function logIn(user) {
  localStorage.setItem("currentUser", JSON.stringify({ name: user.name, email: user.email }));
  updateHeader();
  closeModal();
}

loginBtn.addEventListener("click", (e) => {
  e.preventDefault();
  if (getCurrentUser()) {
    localStorage.removeItem("currentUser");
    updateHeader();
  } else {
    openModal();
  }
});

document.getElementById("toRegister").addEventListener("click", (e) => {
  e.preventDefault();
  showRegister();
});

document.getElementById("toLogin").addEventListener("click", (e) => {
  e.preventDefault();
  showLogin();
});

document.getElementById("closeModal").addEventListener("click", closeModal);

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

if (location.hash === "#login" && !getCurrentUser()) {
  openModal();
}

updateHeader();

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
  const email = document.getElementById("email").value.trim().toLowerCase();
  const pass = document.getElementById("password").value;

  let emailMsg = checkEmail(email);
  let passMsg = pass === "" ? "Введіть пароль" : "";

  if (emailMsg === "" && passMsg === "") {
    const user = getUsers().find((u) => u.email === email);
    if (!user) {
      emailMsg = "Користувача з таким email не знайдено";
    } else if (user.password !== pass) {
      passMsg = "Невірний пароль";
    } else {
      logIn(user);
      return;
    }
  }

  document.getElementById("emailError").textContent = emailMsg;
  document.getElementById("passError").textContent = passMsg;
});

regForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim().toLowerCase();
  const pass = document.getElementById("regPass").value;
  const pass2 = document.getElementById("regPass2").value;

  let nameMsg = "";
  if (name === "") nameMsg = "Введіть ім'я";
  else if (name.length < 2) nameMsg = "Ім'я занадто коротке";

  let emailMsg = checkEmail(email);
  if (emailMsg === "" && getUsers().some((u) => u.email === email)) {
    emailMsg = "Такий email вже зареєстровано";
  }

  const passMsg = checkPassword(pass);
  const pass2Msg = pass2 !== pass ? "Паролі не співпадають" : "";

  document.getElementById("regNameError").textContent = nameMsg;
  document.getElementById("regEmailError").textContent = emailMsg;
  document.getElementById("regPassError").textContent = passMsg;
  document.getElementById("regPass2Error").textContent = pass2Msg;

  if (nameMsg || emailMsg || passMsg || pass2Msg) return;

  const user = { name, email, password: pass };
  const users = getUsers();
  users.push(user);
  saveUsers(users);
  logIn(user);
});
