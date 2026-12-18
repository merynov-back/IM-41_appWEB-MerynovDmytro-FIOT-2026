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

// catalog (LR6: event delegation)
const cardsBox = document.getElementById("cards");
const bookModal = document.getElementById("bookModal");
const bookInfo = document.getElementById("bookInfo");

function renderCatalog() {
  cardsBox.innerHTML = books
    .map(
      (book) => `
      <article class="card" data-id="${book.id}">
        <img src="${book.img}" alt="Обкладинка ${book.title}" width="200" height="280">
        <h3>${book.title}</h3>
        <p class="card__author">${book.author}</p>
        <p class="card__price">${book.price} грн</p>
        <button class="btn btn--small" data-action="add">У кошик</button>
      </article>`
    )
    .join("");
}

function openBook(book) {
  bookInfo.innerHTML = `
    <img src="${book.img}" alt="Обкладинка ${book.title}" width="160" height="224">
    <div>
      <h3>${book.title}</h3>
      <p class="card__author">${book.author}</p>
      <p>${book.description}</p>
      <p>Рік видання: ${book.year}<br>Сторінок: ${book.pages}</p>
      <p class="card__price">${book.price} грн</p>
      <button class="btn btn--small" data-action="add" data-id="${book.id}">У кошик</button>
    </div>`;
  bookModal.classList.add("open");
}

// one listener on the parent instead of a listener on every card
cardsBox.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (!card) return;

  const book = books.find((b) => b.id === Number(card.dataset.id));
  if (e.target.dataset.action === "add") {
    addToCart(book.id);
    e.target.textContent = "Додано";
  } else {
    openBook(book);
  }
});

bookInfo.addEventListener("click", (e) => {
  if (e.target.dataset.action === "add") {
    addToCart(Number(e.target.dataset.id));
    e.target.textContent = "Додано";
  }
});

document.getElementById("closeBook").addEventListener("click", () => {
  bookModal.classList.remove("open");
});

bookModal.addEventListener("click", (e) => {
  if (e.target === bookModal) bookModal.classList.remove("open");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") bookModal.classList.remove("open");
});

// cart with pagination (LR7)
const PER_PAGE = 3;
let cart = JSON.parse(localStorage.getItem("cart") || "[]");
let page = 1;

const cartList = document.getElementById("cartList");
const pagination = document.getElementById("pagination");

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(id) {
  const item = cart.find((i) => i.id === id);
  if (item) {
    item.qty++;
  } else {
    cart.push({ id, qty: 1 });
  }
  saveCart();
  renderCart();
}

function changeQty(id, delta) {
  const item = cart.find((i) => i.id === id);
  item.qty += delta;
  if (item.qty < 1) {
    cart = cart.filter((i) => i.id !== id);
  }
  saveCart();
  renderCart();
}

function renderCart() {
  const pages = Math.max(1, Math.ceil(cart.length / PER_PAGE));
  if (page > pages) page = pages;

  const start = (page - 1) * PER_PAGE;
  const onPage = cart.slice(start, start + PER_PAGE);

  cartList.innerHTML = onPage
    .map((item) => {
      const book = books.find((b) => b.id === item.id);
      return `
      <li class="cart__item" data-id="${book.id}">
        <img src="${book.img}" alt="" width="50" height="70">
        <div class="cart__name"><b>${book.title}</b><br>${book.author}</div>
        <div class="cart__qty">
          <button data-action="minus">-</button>
          <span>${item.qty}</span>
          <button data-action="plus">+</button>
        </div>
        <div class="cart__sum">${book.price * item.qty} грн</div>
        <button class="cart__remove" data-action="remove" title="Видалити">&times;</button>
      </li>`;
    })
    .join("");

  let buttons = "";
  if (pages > 1) {
    for (let i = 1; i <= pages; i++) {
      buttons += `<button class="${i === page ? "active" : ""}" data-page="${i}">${i}</button>`;
    }
  }
  pagination.innerHTML = buttons;

  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  const total = cart.reduce((sum, i) => sum + i.qty * books.find((b) => b.id === i.id).price, 0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = total;
  document.getElementById("cartEmpty").style.display = cart.length ? "none" : "block";
  document.getElementById("cartBottom").style.display = cart.length ? "flex" : "none";
}

cartList.addEventListener("click", (e) => {
  const action = e.target.dataset.action;
  if (!action) return;
  const id = Number(e.target.closest(".cart__item").dataset.id);

  if (action === "plus") changeQty(id, 1);
  if (action === "minus") changeQty(id, -1);
  if (action === "remove") {
    cart = cart.filter((i) => i.id !== id);
    saveCart();
    renderCart();
  }
});

pagination.addEventListener("click", (e) => {
  if (!e.target.dataset.page) return;
  page = Number(e.target.dataset.page);
  renderCart();
});

document.getElementById("cartClear").addEventListener("click", () => {
  cart = [];
  saveCart();
  renderCart();
});

renderCatalog();
renderCart();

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
