/* ============================================================
   TravelKart — WOMEN SAFETY LAYER JAVASCRIPT (Robust Final)
   - Defensive DOM access
   - Clean Leaflet map handling
   - Geolocation fallback (WeatherAPI + Nominatim)
   - Safety index calculation + UI updates
   - SOS + Stop + Voice + Alarm
   - Feedback saved to localStorage
============================================================ */

(() => {
  // ------------ CONFIG ------------
  const WEATHER_API_KEY = "a5bedd233b7b40bba7e161020251311"; // your weatherapi key
  const WEATHERAPI_BASE = "https://api.weatherapi.com/v1";
  const NOMINATIM_SEARCH = "https://nominatim.openstreetmap.org/search?format=json&q=";

  // ------------ DOM SHORTCUTS (defensive) ------------
  const $ = (id) => document.getElementById(id);
  const detectBtn = $("detect-btn");
  const locationText = $("location-text");
  const weatherText = $("weather-text");
  const safetyTipEl = $("safety-tip");
  const mapContainer = $("map");

  const feedbackForm = $("feedback-form");
  const feedbackList = $("feedback-list");

  const sosBtn = $("sos-btn");
  const shareBtn = $("share-btn");
  const callBtn = $("call-btn");
  const emergencyStatus = $("emergency-status");

  const sosOverlay = $("sos-overlay");
  const sosSound = $("sos-sound");
  const stopAlertBtn = $("stop-alert-btn");

  const safetyBar = $("safety-bar");
  const safetyScoreText = $("safety-score-text");

  // ------------ STATE ------------
  let map = null;
  let markersLayer = null;
  let userLat = null;
  let userLon = null;

  // ------------ UTILS ------------
  function safeText(el, text) {
    if (!el) return;
    el.textContent = text;
  }

  function createMapIfNeeded(lat = 20.5937, lon = 78.9629, zoom = 5) {
    if (!mapContainer) return;
    if (!map) {
      map = L.map(mapContainer).setView([lat, lon], zoom);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "© OpenStreetMap contributors",
      }).addTo(map);
      markersLayer = L.layerGroup().addTo(map);
    } else {
      map.setView([lat, lon], zoom);
      if (!markersLayer) markersLayer = L.layerGroup().addTo(map);
    }
  }

  function clearMarkers() {
    if (markersLayer) markersLayer.clearLayers();
  }

  function addMarker(lat, lon, popupHtml, opts = {}) {
    if (!map) return;
    const marker = L.marker([lat, lon], opts);
    if (popupHtml) marker.bindPopup(popupHtml);
    marker.addTo(markersLayer);
    return marker;
  }

  // ------------ WEATHER & LOCATION ------------
  async function fetchWeatherByCoords(lat, lon) {
    try {
      const url = `${WEATHERAPI_BASE}/current.json?key=${WEATHER_API_KEY}&q=${lat},${lon}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Weather API error");
      return await res.json();
    } catch (e) {
      console.error("fetchWeatherByCoords:", e);
      return null;
    }
  }

  async function fetchWeatherByIP() {
    try {
      const url = `${WEATHERAPI_BASE}/current.json?key=${WEATHER_API_KEY}&q=auto:ip`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Weather API error");
      return await res.json();
    } catch (e) {
      console.error("fetchWeatherByIP:", e);
      return null;
    }
  }

  async function reverseGeocodeCity(lat, lon) {
    try {
      const url = `${NOMINATIM_SEARCH}${encodeURIComponent(lat + "," + lon)}`;
      const res = await fetch(url, { headers: { "Accept-Language": "en" } });
      if (!res.ok) throw new Error("Nominatim error");
      const data = await res.json();
      if (data && data.length) return data[0].display_name || data[0].type;
      return null;
    } catch (e) {
      console.error("reverseGeocodeCity:", e);
      return null;
    }
  }

  async function searchLocationByName(name) {
    try {
      const url = `${NOMINATIM_SEARCH}${encodeURIComponent(name)}`;
      const res = await fetch(url, { headers: { "Accept-Language": "en" } });
      if (!res.ok) throw new Error("Nominatim search error");
      const data = await res.json();
      if (data && data.length) return { lat: parseFloat(data[0].lat), lon: parseFloat(data[0].lon), raw: data[0] };
      return null;
    } catch (e) {
      console.error("searchLocationByName:", e);
      return null;
    }
  }

  // Called when user clicks Detect or on load fallback
  async function detectLocationAndWeather() {
    safeText(locationText, "Detecting...");
    safeText(weatherText, "Fetching weather...");
    safeText(safetyTipEl, "Generating tip...");

    createMapIfNeeded(); // ensure map exists

    // Try browser geolocation first
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          userLat = pos.coords.latitude;
          userLon = pos.coords.longitude;

          const cityName = await reverseGeocodeCity(userLat, userLon);
          safeText(locationText, cityName || `${userLat.toFixed(3)}, ${userLon.toFixed(3)}`);

          // Update map and marker
          createMapIfNeeded(userLat, userLon, 13);
          clearMarkers();
          addMarker(userLat, userLon, "📍 You are here");

          const weather = await fetchWeatherByCoords(userLat, userLon);
          if (weather) {
            safeText(weatherText, `${weather.location.name}: ${weather.current.temp_c}°C • ${weather.current.condition.text}`);
            generateSafetyTip(weather.current.temp_c, (weather.current.condition.text || "").toLowerCase(), weather.location.localtime);
          } else {
            safeText(weatherText, "Weather data unavailable.");
            generateSafetyTip(null, "", null);
          }

          addDemoSafeZones(userLat, userLon);
          updateSafetyIndexUsingCoords(userLat, userLon);
        },
        // error callback
        async (err) => {
          console.warn("Geolocation failed:", err);
          // fallback: IP-based location via WeatherAPI
          const weather = await fetchWeatherByIP();
          if (weather) {
            userLat = weather.location.lat;
            userLon = weather.location.lon;
            safeText(locationText, `${weather.location.name}, ${weather.location.region}, ${weather.location.country}`);
            safeText(weatherText, `${weather.current.temp_c}°C • ${weather.current.condition.text}`);
            generateSafetyTip(weather.current.temp_c, (weather.current.condition.text || "").toLowerCase(), weather.location.localtime);

            createMapIfNeeded(userLat, userLon, 12);
            clearMarkers();
            addMarker(userLat, userLon, `📍 ${weather.location.name}`);
            addDemoSafeZones(userLat, userLon);
            updateSafetyIndexUsingCoords(userLat, userLon);
          } else {
            safeText(locationText, "Unable to detect location.");
            safeText(weatherText, "Weather unavailable.");
            generateSafetyTip(null, "", null);
            createMapIfNeeded(); // default India view
          }
        },
        { timeout: 8000 }
      );
    } else {
      // no geolocation support - fallback to IP
      const weather = await fetchWeatherByIP();
      if (weather) {
        userLat = weather.location.lat;
        userLon = weather.location.lon;
        safeText(locationText, `${weather.location.name}, ${weather.location.region}, ${weather.location.country}`);
        safeText(weatherText, `${weather.current.temp_c}°C • ${weather.current.condition.text}`);
        generateSafetyTip(weather.current.temp_c, (weather.current.condition.text || "").toLowerCase(), weather.location.localtime);

        createMapIfNeeded(userLat, userLon, 12);
        clearMarkers();
        addMarker(userLat, userLon, `📍 ${weather.location.name}`);
        addDemoSafeZones(userLat, userLon);
        updateSafetyIndexUsingCoords(userLat, userLon);
      } else {
        safeText(locationText, "Location not available.");
        safeText(weatherText, "Weather unavailable.");
        generateSafetyTip(null, "", null);
        createMapIfNeeded();
      }
    }
  }

  // ------------ SAFETY TIP ------------
  function generateSafetyTip(tempC, conditionLowercase, localtime) {
    try {
      let tip = "Stay alert and travel smart.";
      // prefer localtime if provided
      let hour = new Date().getHours();
      if (localtime) {
        const dt = new Date(localtime);
        if (!isNaN(dt.getTime())) hour = dt.getHours();
      }

      if (hour >= 21 || hour < 5) tip = "🌙 Avoid isolated roads after 9 PM.";
      else if (conditionLowercase && conditionLowercase.includes("rain")) tip = "🌧 Carry an umbrella and avoid low-lit areas.";
      else if (tempC !== null && tempC !== undefined) {
        if (tempC > 35) tip = "🔥 Stay hydrated and avoid long walks in the heat.";
        else if (tempC < 10) tip = "❄️ Dress warmly and prefer public transport at night.";
        else tip = "✅ Conditions look good. Stay aware of surroundings.";
      }

      safeText(safetyTipEl, tip);
    } catch (e) {
      console.error("generateSafetyTip error:", e);
      safeText(safetyTipEl, "Stay alert and travel smart.");
    }
  }

  // ------------ DEMO SAFE ZONES (markers) ------------
  function addDemoSafeZones(centerLat, centerLon) {
    try {
      clearMarkers();
      // user marker
      addMarker(centerLat, centerLon, "📍 You are here");

      // generate 3 demo safe zones around center
      const offsets = [
        [0.007, 0.007],
        [-0.008, 0.006],
        [0.006, -0.009],
      ];
      offsets.forEach((o, i) => {
        const lat = centerLat + o[0];
        const lon = centerLon + o[1];
        addMarker(lat, lon, `✅ Safe Zone ${i + 1}`);
      });
    } catch (e) {
      console.error("addDemoSafeZones error:", e);
    }
  }

  // ------------ SAFETY INDEX (uses weatherapi) ------------
  function calculateSafetyIndexFromWeatherText(weatherTextLower, hour) {
    let score = 90;
    if (!weatherTextLower) return score;
    if (weatherTextLower.includes("rain") || weatherTextLower.includes("storm")) score -= 20;
    else if (weatherTextLower.includes("fog") || weatherTextLower.includes("haze")) score -= 10;
    if (hour >= 21 || hour < 5) score -= 30;
    else if (hour >= 17 && hour < 21) score -= 10;
    return Math.max(10, Math.min(score, 100));
  }

  async function updateSafetyIndexUsingCoords(lat, lon) {
    if (!safetyBar || !safetyScoreText) return;
    try {
      let weatherData = null;
      if (lat !== undefined && lon !== undefined && lat !== null && lon !== null) {
        weatherData = await fetchWeatherByCoords(lat, lon);
      }
      if (!weatherData) weatherData = await fetchWeatherByIP();
      if (!weatherData) {
        safetyScoreText.textContent = "Unable to calculate safety score.";
        return;
      }

      const weatherCond = (weatherData.current.condition.text || "").toLowerCase();
      const localtime = weatherData.location.localtime;
      const hour = new Date(localtime).getHours();
      const score = calculateSafetyIndexFromWeatherText(weatherCond, hour);

      // update bar
      safetyBar.style.width = `${score}%`;
      if (score > 75) safetyBar.style.background = "linear-gradient(90deg, #00ff80, #00ffd5)";
      else if (score > 50) safetyBar.style.background = "linear-gradient(90deg, #ffcc00, #ffaa00)";
      else safetyBar.style.background = "linear-gradient(90deg, #ff0033, #cc0000)";

      safetyScoreText.textContent = `Safety Index: ${score}/100 — ${getSafetyComment(score)}`;
    } catch (e) {
      console.error("updateSafetyIndexUsingCoords error:", e);
      safetyScoreText.textContent = "Unable to calculate safety score.";
    }
  }

  // wrapper to call updateSafetyIndexUsingCoords using known coords or IP
  async function updateSafetyIndex() {
    if (userLat && userLon) {
      await updateSafetyIndexUsingCoords(userLat, userLon);
    } else {
      const weather = await fetchWeatherByIP();
      if (weather) {
        await updateSafetyIndexUsingCoords(weather.location.lat, weather.location.lon);
      } else {
        if (safetyScoreText) safetyScoreText.textContent = "Unable to calculate safety score.";
      }
    }
  }

  function getSafetyComment(score) {
    if (score >= 80) return "Very Safe ✅";
    if (score >= 60) return "Moderate — Stay Alert ⚠️";
    if (score >= 40) return "Risky — Avoid late hours 🚫";
    return "Unsafe — Seek help or safe zone ❗";
  }

  // ------------ SOS / EMERGENCY HANDLING ------------
  function playVoiceAlert(message) {
    try {
      if (!window.speechSynthesis) return;
      const utter = new SpeechSynthesisUtterance(message);
      utter.lang = "en-IN";
      utter.pitch = 1;
      utter.rate = 1;
      utter.volume = 1;
      window.speechSynthesis.speak(utter);
    } catch (e) {
      console.error("playVoiceAlert error:", e);
    }
  }

  function closeSOSAlert() {
    if (sosOverlay) sosOverlay.classList.remove("show");
    if (sosSound) {
      try {
        sosSound.pause();
      } catch (e) {}
    }
    if (emergencyStatus) emergencyStatus.textContent = "";
  }

  if (sosBtn) {
    sosBtn.addEventListener("click", () => {
      if (emergencyStatus) {
        emergencyStatus.textContent = "🚨 SOS ALERT TRIGGERED!";
        emergencyStatus.style.color = "#ff4d6d";
      }
      if (sosOverlay) sosOverlay.classList.add("show");
      if (sosSound) {
        try {
          sosSound.currentTime = 0;
          sosSound.play().catch(() => {});
        } catch (e) {}
      }
      playVoiceAlert("Emergency Alert Activated. Stay calm and remain where you are.");

      const autoClose = setTimeout(() => closeSOSAlert(), 5000);
      if (stopAlertBtn) {
        stopAlertBtn.onclick = () => {
          clearTimeout(autoClose);
          playVoiceAlert("Alert canceled. You are safe now.");
          closeSOSAlert();
        };
      }
    });
  }

  if (shareBtn) {
    shareBtn.addEventListener("click", () => {
      if (!navigator.geolocation) {
        if (emergencyStatus) emergencyStatus.textContent = "⚠ Location not supported.";
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude;
          const lon = pos.coords.longitude;
          const url = `https://www.google.com/maps?q=${lat},${lon}`;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url).then(() => {
              if (emergencyStatus) emergencyStatus.textContent = "📍 Location copied to clipboard.";
            }).catch(() => {
              if (emergencyStatus) emergencyStatus.textContent = "📍 Could not copy to clipboard.";
            });
          } else {
            if (emergencyStatus) emergencyStatus.textContent = `📍 ${url}`;
          }
        },
        (err) => {
          if (emergencyStatus) emergencyStatus.textContent = "⚠ Unable to get location.";
        }
      );
    });
  }

  if (callBtn) {
    callBtn.addEventListener("click", () => {
      playVoiceAlert("Connecting you to the nearest emergency helpline.");
      try {
        window.open("tel:112");
      } catch (e) {
        console.error("callBtn open tel error", e);
      }
    });
  }

  // ------------ FEEDBACK (localStorage + UI) ------------
  const FEEDBACK_KEY = "estrip_safety_feedback_v1";
  function loadSavedFeedbacks() {
    if (!feedbackList) return;
    try {
      const saved = JSON.parse(localStorage.getItem(FEEDBACK_KEY) || "[]");
      feedbackList.innerHTML = "";
      saved.forEach((f) => {
        const el = document.createElement("div");
        el.className = "feedback-entry";
        el.innerHTML = `<strong>📍 ${escapeHtml(f.loc)}</strong><br>${escapeHtml(f.text)}`;
        feedbackList.appendChild(el);
      });
    } catch (e) {
      console.error("loadSavedFeedbacks error:", e);
    }
  }

  function saveFeedbackToStorage(loc, text) {
    try {
      const saved = JSON.parse(localStorage.getItem(FEEDBACK_KEY) || "[]");
      saved.unshift({ loc, text, time: Date.now() });
      localStorage.setItem(FEEDBACK_KEY, JSON.stringify(saved.slice(0, 200))); // cap 200 entries
    } catch (e) {
      console.error("saveFeedbackToStorage error:", e);
    }
  }

  if (feedbackForm) {
    feedbackForm.addEventListener("submit", (ev) => {
      ev.preventDefault();
      try {
        const locInput = $("feedback-location");
        const textInput = $("feedback-text");
        if (!locInput || !textInput) return;
        const loc = locInput.value.trim();
        const text = textInput.value.trim();
        if (!loc || !text) return;
        const el = document.createElement("div");
        el.className = "feedback-entry";
        el.innerHTML = `<strong>📍 ${escapeHtml(loc)}</strong><br>${escapeHtml(text)}`;
        if (feedbackList) feedbackList.prepend(el);
        saveFeedbackToStorage(loc, text);
        feedbackForm.reset();
      } catch (e) {
        console.error("feedback submit error:", e);
      }
    });
  }

  // ------------ SAFETY INDEX AUTO UPDATE ------------
  // Update every 10 minutes
  setInterval(() => {
    try {
      updateSafetyIndex();
    } catch (e) {
      console.error("safety index interval error:", e);
    }
  }, 10 * 60 * 1000);

  // wrapper for updateSafetyIndex for UI safety
  async function updateSafetyIndex() {
    // try coords first, fallback to IP
    if (userLat && userLon) {
      await updateSafetyIndexUsingCoords(userLat, userLon);
    } else {
      const weather = await fetchWeatherByIP();
      if (weather && weather.location) {
        await updateSafetyIndexUsingCoords(weather.location.lat, weather.location.lon);
      } else {
        if (safetyScoreText) safetyScoreText.textContent = "Unable to calculate safety score.";
      }
    }
  }

  async function updateSafetyIndexUsingCoords(lat, lon) {
    if (!safetyBar || !safetyScoreText) return;
    try {
      const weather = await fetchWeatherByCoords(lat, lon);
      if (!weather || !weather.current) {
        safetyScoreText.textContent = "Unable to calculate safety score.";
        return;
      }
      const weatherCond = (weather.current.condition.text || "").toLowerCase();
      const localtime = weather.location && weather.location.localtime ? weather.location.localtime : null;
      const hour = localtime ? new Date(localtime).getHours() : new Date().getHours();
      const score = calculateSafetyIndexFromWeatherText(weatherCond, hour);

      safetyBar.style.width = `${score}%`;
      if (score > 75) safetyBar.style.background = "linear-gradient(90deg, #00ff80, #00ffd5)";
      else if (score > 50) safetyBar.style.background = "linear-gradient(90deg, #ffcc00, #ffaa00)";
      else safetyBar.style.background = "linear-gradient(90deg, #ff0033, #cc0000)";

      safetyScoreText.textContent = `Safety Index: ${score}/100 — ${getSafetyComment(score)}`;
    } catch (e) {
      console.error("updateSafetyIndexUsingCoords error:", e);
      safetyScoreText.textContent = "Unable to calculate safety score.";
    }
  }

  // helpers reused from above
  function calculateSafetyIndexFromWeatherText(weatherTextLower, hour) {
    let score = 90;
    if (!weatherTextLower) return score;
    if (weatherTextLower.includes("rain") || weatherTextLower.includes("storm")) score -= 20;
    else if (weatherTextLower.includes("fog") || weatherTextLower.includes("haze")) score -= 10;
    if (hour >= 21 || hour < 5) score -= 30;
    else if (hour >= 17 && hour < 21) score -= 10;
    return Math.max(10, Math.min(score, 100));
  }
  function getSafetyComment(score) {
    if (score >= 80) return "Very Safe ✅";
    if (score >= 60) return "Moderate — Stay Alert ⚠️";
    if (score >= 40) return "Risky — Avoid late hours 🚫";
    return "Unsafe — Seek help or safe zone ❗";
  }

  // ------------ SMALL HELPERS ------------
  function escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  // ------------ STARTUP: initialize map and load feedbacks ------------
  try {
    createMapIfNeeded(); // default map
    loadSavedFeedbacks();
    // initial safety index attempt
    updateSafetyIndex().catch((e) => console.warn("initial safety index failed", e));
  } catch (e) {
    console.error("startup error:", e);
  }

  // Attach detect button if available
  if (detectBtn) detectBtn.addEventListener("click", detectLocationAndWeather);

  // expose a small API on window for debugging (optional)
  window.estripSafety = {
    detectLocationAndWeather,
    updateSafetyIndex,
    createMapIfNeeded,
    addDemoSafeZones,
    closeSOSAlert,
  };
})();
