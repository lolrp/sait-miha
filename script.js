/*
  НАСТРОЙКИ ДЛЯ ЗАЯВОК
  Замени значения ниже на свои:
  whatsappNumber — номер WhatsApp без плюса, пример: 79001234567
  telegramUser — username Telegram без @
  maxLink — ссылка на профиль/чат MAX
  emailTo — почта для заявки
*/
const CONTACTS = {
  whatsappNumber: "79999999999",
  telegramUser: "YOUR_USERNAME",
  maxLink: "https://max.ru/YOUR_MAX_PROFILE",
  emailTo: "info@example.ru"
};

let currentLang = localStorage.getItem("siteLang") || "ru";
const savedTheme = localStorage.getItem("siteTheme") || "light";

const langButton = document.getElementById("langButton");
const themeButton = document.getElementById("themeButton");
const menuButton = document.getElementById("menuButton");
const mobileNav = document.getElementById("mobileNav");
const toTopButton = document.getElementById("toTopButton");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
}

function applyLanguage() {
  document.documentElement.lang = currentLang;

  document.querySelectorAll("[data-ru][data-en]").forEach((element) => {
    element.textContent = element.dataset[currentLang];
  });

  if (langButton) {
    langButton.textContent = currentLang === "ru" ? "EN" : "RU";
  }

  localStorage.setItem("siteLang", currentLang);
}

function applyThemeButton() {
  if (!themeButton) return;
  themeButton.textContent = document.body.classList.contains("dark") ? "☀" : "☾";
}

if (langButton) {
  langButton.addEventListener("click", () => {
    currentLang = currentLang === "ru" ? "en" : "ru";
    applyLanguage();
  });
}

if (themeButton) {
  themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("siteTheme", document.body.classList.contains("dark") ? "dark" : "light");
    applyThemeButton();
  });
}

if (menuButton && mobileNav) {
  menuButton.addEventListener("click", () => {
    mobileNav.classList.toggle("open");
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("open");
    });
  });
}

window.addEventListener("scroll", () => {
  if (!toTopButton) return;
  toTopButton.classList.toggle("show", window.scrollY > 500);
});

if (toTopButton) {
  toTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function getFormData() {
  const form = document.getElementById("requestForm");
  const status = document.getElementById("formStatus");

  if (!form) return null;

  const data = {
    name: form.name.value.trim(),
    phone: form.phone.value.trim(),
    email: form.email.value.trim(),
    message: form.message.value.trim()
  };

  if (!data.name || !data.phone) {
    setStatus(currentLang === "ru" ? "Заполните имя и телефон." : "Please fill in your name and phone.", "error");
    return null;
  }

  return data;
}

function setStatus(text, type = "") {
  const status = document.getElementById("formStatus");
  if (!status) return;

  status.textContent = text;
  status.className = `status ${type}`;
}

function formatRequestText(data) {
  if (currentLang === "ru") {
    return [
      "Новая заявка с сайта Юг Строй:",
      "",
      `Имя: ${data.name}`,
      `Телефон: ${data.phone}`,
      `Email: ${data.email || "не указан"}`,
      `Сообщение: ${data.message || "без сообщения"}`
    ].join("\n");
  }

  return [
    "New request from Yug Stroy website:",
    "",
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email || "not specified"}`,
    `Message: ${data.message || "no message"}`
  ].join("\n");
}

function sendToWhatsApp() {
  const data = getFormData();
  if (!data) return;

  const text = encodeURIComponent(formatRequestText(data));
  window.open(`https://wa.me/${CONTACTS.whatsappNumber}?text=${text}`, "_blank");
  setStatus(currentLang === "ru" ? "Открылся WhatsApp. Нажмите отправить сообщение." : "WhatsApp opened. Press send.", "success");
}

function sendToTelegram() {
  const data = getFormData();
  if (!data) return;

  const text = formatRequestText(data);

  navigator.clipboard?.writeText(text);
  window.open(`https://t.me/${CONTACTS.telegramUser}`, "_blank");

  setStatus(
    currentLang === "ru"
      ? "Текст заявки скопирован. Вставьте его в Telegram и отправьте."
      : "The request text has been copied. Paste it into Telegram and send.",
    "success"
  );
}

function sendToMax() {
  const data = getFormData();
  if (!data) return;

  const text = formatRequestText(data);
  navigator.clipboard?.writeText(text);

  window.open(CONTACTS.maxLink, "_blank");

  setStatus(
    currentLang === "ru"
      ? "Текст заявки скопирован. Вставьте его в MAX и отправьте."
      : "The request text has been copied. Paste it into MAX and send.",
    "success"
  );
}

function sendToEmail() {
  const data = getFormData();
  if (!data) return;

  const subject = encodeURIComponent(currentLang === "ru" ? "Новая заявка с сайта Юг Строй" : "New request from Yug Stroy website");
  const body = encodeURIComponent(formatRequestText(data));

  window.location.href = `mailto:${CONTACTS.emailTo}?subject=${subject}&body=${body}`;
  setStatus(currentLang === "ru" ? "Открылось почтовое приложение." : "Email app opened.", "success");
}

function copyRequest() {
  const data = getFormData();
  if (!data) return;

  navigator.clipboard?.writeText(formatRequestText(data));
  setStatus(currentLang === "ru" ? "Текст заявки скопирован." : "Request text copied.", "success");
}

function calculatePrice() {
  const metersInput = document.getElementById("meters");
  const result = document.getElementById("priceResult");

  if (!metersInput || !result) return;

  const meters = Number(metersInput.value);

  if (!meters || meters < 1) {
    result.textContent = currentLang === "ru" ? "Введите примерное количество метров." : "Enter approximate meters.";
    return;
  }

  const min = meters * 250;
  const max = meters * 450;

  result.textContent = currentLang === "ru"
    ? `Ориентировочно: от ${min.toLocaleString("ru-RU")} до ${max.toLocaleString("ru-RU")} ₽`
    : `Approximate estimate: from ${min.toLocaleString("en-US")} to ${max.toLocaleString("en-US")} RUB`;
}

applyLanguage();
applyThemeButton();
