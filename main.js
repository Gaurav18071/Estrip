/* ============================================================
   TravelKart — MAIN JAVASCRIPT (FINAL STABLE)
   - Translator (text/mic/speak)
   - Currency (exchangerate.host)
   - Weather (WeatherAPI key)
   - Chatbot toggle (with close)
   - Safety drawer + modal
   - Floating buttons
   - Scroll reveal (IntersectionObserver)
   - Defensive coding: checks for missing elements
============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  /* ============================
     CONFIG
  ============================ */
  const WEATHER_API_KEY = "a5bedd233b7b40bba7e161020251311";
  const CURRENCY_POLL_MS = 30_000; // 30s
  const WEATHER_POLL_MS = 30_000; // 30s

  /* ============================
     HELPERS
  ============================ */
  const qs = (sel) => document.querySelector(sel);
  const qid = (id) => document.getElementById(id);

  function safeAddListener(el, evt, fn) {
    if (!el) return;
    el.addEventListener(evt, fn);
  }

  /* ============================
     TYPEWRITER (HERO)
  ============================ */
  (function initTypewriter() {
    const el = qid("typewriter");
    if (!el) return;
    const messages = [
      "Discover vibrant culture.",
      "Book smarter. Travel better.",
      "Experience India like never before."
    ];
    let mi = 0, ci = 0;
    function typeOnce() {
      const msg = messages[mi];
      if (ci < msg.length) {
        el.textContent += msg[ci++];
        setTimeout(typeOnce, 60);
      } else {
        setTimeout(() => {
          el.textContent = "";
          ci = 0;
          mi = (mi + 1) % messages.length;
          typeOnce();
        }, 1400);
      }
    }
    typeOnce();
  })();

  /* ============================
     TRANSLATOR
  ============================ */
  (function initTranslator() {
    const openBtn = qid("translator-btn");
    const modal = qid("translator-modal");
    const closeBtn = qid("close-translator");
    const input = qid("translate-input");
    const output = qid("translation-output");
    const translateBtn = qid("translate-btn");
    const micBtn = qid("mic-btn");
    const speakBtn = qid("speak-btn");
    const langSelect = qid("language-select");

    safeAddListener(openBtn, "click", () => modal?.classList.remove("hidden"));
    safeAddListener(closeBtn, "click", () => modal?.classList.add("hidden"));

    safeAddListener(translateBtn, "click", async () => {
      if (!input || !output || !langSelect) return;
      const txt = input.value.trim();
      if (!txt) {
        output.textContent = "⚠ Please type something.";
        return;
      }
      output.textContent = "Translating...";
      try {
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(txt)}&langpair=en|${encodeURIComponent(langSelect.value)}`;
        const res = await fetch(url);
        const data = await res.json();
        const translated = data?.responseData?.translatedText || null;
        output.textContent = translated || "⚠ Translation failed.";
      } catch (err) {
        output.textContent = "⚠ Could not connect.";
        console.error("Translator error:", err);
      }
    });

    safeAddListener(micBtn, "click", () => {
      if (!input) return;
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRec) {
        alert("Speech recognition not supported in this browser.");
        return;
      }
      try {
        const r = new SpeechRec();
        r.lang = "en-IN";
        r.onresult = (ev) => {
          input.value = ev.results[0][0].transcript || input.value;
        };
        r.onerror = (e) => console.warn("Speech rec error:", e);
        r.start();
      } catch (err) {
        console.warn("Mic start failed:", err);
      }
    });

    safeAddListener(speakBtn, "click", () => {
      if (!output || !langSelect) return;
      const text = (output.textContent || "").trim();
      if (!text) return;
      try {
        const ut = new SpeechSynthesisUtterance(text);
        ut.lang = langSelect.value || "en-IN";
        window.speechSynthesis.speak(ut);
      } catch (err) {
        console.warn("TTS failed:", err);
      }
    });
  })();

  /* ============================
     CURRENCY (HOMEPAGE WIDGET)
     Using exchangerate.host (free, no key)
  ============================ */
  (function initCurrency() {
    const box = qid("currency-data");
    if (!box) return;

    async function fetchAndRender() {
      try {
        const res = await fetch("https://api.exchangerate.host/latest?base=USD&symbols=INR");
        if (!res.ok) throw new Error("Currency API error");
        const data = await res.json();
        const rate = data?.rates?.INR;
        if (rate) box.textContent = `1 USD = ₹${rate.toFixed(2)}`;
        else box.textContent = "Unable to update.";
      } catch (err) {
        box.textContent = "Unable to update.";
        console.error("Currency error:", err);
      }
    }

    fetchAndRender();
    setInterval(fetchAndRender, CURRENCY_POLL_MS);
  })();

  /* ============================
     WEATHER (HOMEPAGE + DETAILED PAGE)
     Homepage: uses auto:ip (light)
     Detailed page: uses geolocation and forecast
  ============================ */
  (function initWeather() {
    const homeBox = qid("weather-data");
    const homeAlert = qid("weather-alert");

    async function fetchCurrentByIP() {
      try {
        const url = `https://api.weatherapi.com/v1/current.json?key=${WEATHER_API_KEY}&q=auto:ip`;
        const res = await fetch(url);
        if (!res.ok) throw new Error("Weather API error");
        const data = await res.json();
        return data;
      } catch (err) {
        console.error("Weather (IP) error:", err);
        return null;
      }
    }

    async function updateHomeWeather() {
      if (!homeBox) return;
      const data = await fetchCurrentByIP();
      if (!data) {
        homeBox.textContent = "Unable to update.";
        if (homeAlert) homeAlert.textContent = "";
        return;
      }
      const c = data.current;
      const loc = data.location?.name || "";
      homeBox.innerHTML = `${loc} • ${c.temp_c}°C<br>${c.condition.text} • ${c.wind_kph} km/h`;
      if (homeAlert) {
        if (c.temp_c > 33) homeAlert.textContent = "🔥 Hot day, stay hydrated!";
        else if (/rain/i.test(c.condition.text)) homeAlert.textContent = "🌧 Rain expected — carry an umbrella!";
        else homeAlert.textContent = "🌤 Weather looks good for travel!";
      }
    }

    updateHomeWeather();
    setInterval(updateHomeWeather, WEATHER_POLL_MS);

    // Detailed weather page (weather.html)
    const wLocation = qid("weather-location");
    if (!wLocation) return; // detailed page not open

    async function fetchForecast(lat, lon) {
      try {
        const url = `https://api.weatherapi.com/v1/forecast.json?key=${WEATHER_API_KEY}&q=${lat},${lon}&days=1&aqi=no&alerts=no`;
        const res = await fetch(url);
        if (!res.ok) throw new Error("Forecast API error");
        const data = await res.json();
        return data;
      } catch (err) {
        console.error("Forecast fetch error:", err);
        return null;
      }
    }

    function renderDetailed(data) {
      if (!data) return;
      const c = data.current;
      const f = data.forecast?.forecastday?.[0]?.hour || [];
      qid("weather-location").textContent = `${data.location.name}, ${data.location.region}, ${data.location.country}`;
      qid("w-temp") && (qid("w-temp").textContent = `${c.temp_c}°C`);
      qid("w-wind") && (qid("w-wind").textContent = `${c.wind_kph} km/h`);
      qid("w-humidity") && (qid("w-humidity").textContent = `${c.humidity}%`);
      qid("w-uv") && (qid("w-uv").textContent = `${c.uv}`);
      qid("w-condition") && (qid("w-condition").textContent = `${c.condition.text}`);
      qid("w-feels") && (qid("w-feels").textContent = `${c.feelslike_c}°C`);
      qid("w-sunrise") && (qid("w-sunrise").textContent = data.forecast.forecastday[0].astro.sunrise);
      qid("w-sunset") && (qid("w-sunset").textContent = data.forecast.forecastday[0].astro.sunset);

      const forecastList = qid("forecast-list");
      if (forecastList) {
        forecastList.innerHTML = "";
        f.slice(0, 6).forEach(hour => {
          const time = hour.time.split(" ")[1];
          const node = document.createElement("div");
          node.className = "forecast-item";
          node.innerHTML = `<span>${time}</span><span>${hour.temp_c}°C</span><span>${hour.condition.text}</span>`;
          forecastList.appendChild(node);
        });
      }

      // AI tips (simple rules)
      qid("ai-tip") && (qid("ai-tip").textContent =
        c.temp_c > 34 ? "🔥 High temperature — avoid afternoon travel." :
        /rain/i.test(c.condition.text) ? "🌧 Rain expected — carry umbrella." :
        "✨ Smooth weather for sightseeing.");

      qid("ai-clothes") && (qid("ai-clothes").textContent =
        c.temp_c < 18 ? "🧥 Wear warm layers." :
        c.temp_c < 28 ? "👕 Light cotton clothing." :
        "🩳 Very hot — stay hydrated, avoid heavy clothes.");

      const hourNow = new Date().getHours();
      qid("ai-visit") && (qid("ai-visit").textContent =
        hourNow < 11 ? "🌄 Perfect time to explore!" :
        hourNow < 17 ? "🌤 Afternoon OK — stay hydrated." :
        "🌙 Best to stay indoors — night forecast unstable.");
    }

    // Try geolocation for detailed page
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        const data = await fetchForecast(lat, lon);
        if (data) renderDetailed(data);
        else wLocation.textContent = "Unable to fetch weather details.";
      }, async () => {
        // fallback: use auto:ip
        const data = await fetchForecast("auto:ip", ""); // weatherapi accepts "auto:ip" only as q param, so pass as string
        if (data) renderDetailed(data);
        else wLocation.textContent = "Unable to fetch weather details.";
      }, { timeout: 8000 });
    } else {
      // no geolocation
      (async () => {
        const data = await fetchForecast("auto:ip", "");
        if (data) renderDetailed(data);
        else wLocation.textContent = "Unable to fetch weather details.";
      })();
    }
  })();

  /* ============================
     SAFETY DRAWER + MODAL
  ============================ */
  (function initSafety() {
    const safetyBtn = qid("safety-btn");
    const overlay = qid("safety-overlay");
    const drawer = qid("safety-confirm");
    const modal = qid("safety-modal");
    const yesBtn = qid("safety-yes");
    const noBtn = qid("safety-no");
    const closeModal = qid("close-safety");
    const emergencyBtn = qid("emergency-btn");
    const detailsBtn = qid("safety-details");

    // small helper to simulate safety data (demo)
    function simulateSafetyData() {
      qid("safety-status") && (qid("safety-status").textContent = "🟢 Safety Status: Moderate");
      qid("safe-zones") && (qid("safe-zones").innerHTML = "<li>✅ Coffee Bond Café</li><li>✅ Metro Safe Zone</li>");
      qid("local-guides") && (qid("local-guides").innerHTML = "<li>Priya Sharma (Jaipur)</li>");
      qid("safety-tip") && (qid("safety-tip").textContent = "Avoid isolated areas after 9 PM.");
      qid("update-time") && (qid("update-time").textContent = `Updated ${new Date().toLocaleTimeString()}`);
    }

    safeAddListener(safetyBtn, "click", () => {
      overlay?.classList.remove("hidden");
      drawer?.classList.add("show");
    });

    safeAddListener(noBtn, "click", () => {
      overlay?.classList.add("hidden");
      drawer?.classList.remove("show");
    });

    safeAddListener(yesBtn, "click", () => {
      drawer?.classList.remove("show");
      modal?.classList.remove("hidden");
      // simulate loading safety content
      simulateSafetyData();
    });

    safeAddListener(closeModal, "click", () => {
      modal?.classList.add("hidden");
      overlay?.classList.add("hidden");
    });

    safeAddListener(emergencyBtn, "click", () => {
      if (confirm("Call emergency number 112?")) {
        window.location.href = "tel:112";
      }
    });

    safeAddListener(detailsBtn, "click", () => {
      window.location.href = "safety.html";
    });

    // touch swipe down to close drawer (mobile)
    if (drawer) {
      let startY = 0, endY = 0;
      drawer.addEventListener("touchstart", (e) => startY = e.touches[0].clientY);
      drawer.addEventListener("touchmove", (e) => endY = e.touches[0].clientY);
      drawer.addEventListener("touchend", () => {
        if (endY - startY > 80) {
          drawer.classList.remove("show");
          overlay.classList.add("hidden");
        }
      });
    }
  })();

  /* ============================
     CHATBOT
  ============================ */
  (function initChatbot() {
    const chatbotBtn = qid("chatbot-btn");
    const chatbotBox = qid("chatbot-box");
    const closeChat = qid("close-chatbot"); // added close button in HTML

    safeAddListener(chatbotBtn, "click", () => {
      chatbotBox?.classList.toggle("hidden");
    });
    safeAddListener(closeChat, "click", () => {
      chatbotBox?.classList.add("hidden");
    });
  })();

  /* ============================
     SCROLL REVEAL (IntersectionObserver)
  ============================ */
  (function initReveal() {
    const els = document.querySelectorAll("section, .service-card, .event-card, .hub-card, .widget");
    if (!("IntersectionObserver" in window)) {
      // fallback: simple reveal on load
      els.forEach(el => {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      });
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          entry.target.style.transition = "all 0.7s ease-out";
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    els.forEach(el => {
      el.style.opacity = "0";
      el.style.transform = "translateY(20px)";
      io.observe(el);
    });
  })();

  /* ============================
     SAFEGUARD: Ensure no thrown errors stop script
  ============================ */
  window.addEventListener("error", (ev) => {
    // log silently but keep app alive
    console.warn("Runtime error captured:", ev.message);
  });

}); // DOMContentLoaded end
