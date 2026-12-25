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

  try {
    const alreadyGranted = window.localStorage.getItem(sessionKey) === "granted"
      || window.sessionStorage.getItem(sessionKey) === "granted";
    if (alreadyGranted) {
      window.localStorage.setItem(sessionKey, "granted");
      gate.hidden = true;
      document.documentElement.classList.remove("access-locked");
      return;
    }
  } catch (error) {
    console.error("Site erişim durumu okunamadı.", error);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (password.value !== "281126") {
      message.textContent = "Şifre yanlış. Tekrar dene.";
      password.value = "";
      password.focus();
      return;
    }

    try {
      window.localStorage.setItem(sessionKey, "granted");
    } catch (error) {
      message.textContent = "Oturum açılamadı. Tarayıcı depolama iznini kontrol et.";
      console.error("Site erişim durumu kaydedilemedi.", error);
      return;
    }

    gate.hidden = true;
    document.documentElement.classList.remove("access-locked");
  });
})();
