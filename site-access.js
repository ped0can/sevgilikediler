(() => {
  const gate = document.querySelector("#siteAccessGate");
  const form = document.querySelector("#siteAccessForm");
  const password = document.querySelector("#siteAccessPassword");
  const message = document.querySelector("#siteAccessError");
  const sessionKey = "melike-eren-site-access";

  if (!gate || !form || !password || !message) {
    console.error("Site şifre ekranı başlatılamadı.");
    return;
  }

  // Eski oturum kalıntısı varsa temizle ki her girişte şifre istesin
  try {
    window.localStorage.removeItem(sessionKey);
    window.sessionStorage.removeItem(sessionKey);
  } catch (error) {
    console.error("Eski erişim durumu temizlenemedi.", error);
  }

  gate.hidden = false;
  document.documentElement.classList.add("access-locked");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (password.value !== "281126") {
      message.textContent = "Şifre yanlış. Tekrar dene.";
      password.value = "";
      password.focus();
      return;
    }

    message.textContent = "";
    password.value = "";
    gate.hidden = true;
    document.documentElement.classList.remove("access-locked");
  });
})();
