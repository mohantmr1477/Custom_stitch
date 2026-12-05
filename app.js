const WHATSAPP_NUMBER = "917676075208";
const ADDRESS = "Thumatagere, Bangarpet, Karnataka 563114";
const STORAGE_KEYS = {
  favorites: "custom-stitch-favorites",
  waitlist: "custom-stitch-beadwork-waitlist",
  accounts: "custom-stitch-accounts",
  session: "custom-stitch-session"
};
const PASSWORD_ITERATIONS = 150000;

const designs = [
  {
    code: "CS-EMB-101",
    name: "Royal Peacock Neck",
    category: "Bridal",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Bride_offering_her_respects_to_God_through_a_traditional_gesture_known_as_Namaskaram_%2801%29-1.jpg/960px-Bride_offering_her_respects_to_God_through_a_traditional_gesture_known_as_Namaskaram_%2801%29-1.jpg",
    description: "A statement neckline inspired by the graceful peacock, finished with intricate threadwork for your most treasured occasions.",
    fabrics: "Silk, raw silk, velvet",
    timing: "10–14 days"
  },
  {
    code: "CS-EMB-102",
    name: "Garden Bloom",
    category: "Floral",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Textile_exhibits_at_the_Indian_Museum%2C_Kolkata_02.jpg/960px-Textile_exhibits_at_the_Indian_Museum%2C_Kolkata_02.jpg",
    description: "Delicate floral detailing that brings a soft, hand-finished touch to everyday celebrations and special gatherings.",
    fabrics: "Cotton silk, georgette, chiffon",
    timing: "7–10 days"
  },
  {
    code: "CS-EMB-103",
    name: "Golden Heirloom",
    category: "Traditional",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/12/Silk_saree_2.jpg",
    description: "Classic motifs and rich, considered detail make this a timeless choice for festive wear and family occasions.",
    fabrics: "Silk, brocade, velvet",
    timing: "10–14 days"
  },
  {
    code: "CS-EMB-104",
    name: "Mirror Garden",
    category: "Mirror Work",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Green_brocade_silk_saree.jpg/960px-Green_brocade_silk_saree.jpg",
    description: "Light-catching mirror accents surrounded by fine embroidery, designed to add a little celebration to every movement.",
    fabrics: "Cotton, georgette, crepe",
    timing: "8–12 days"
  },
  {
    code: "CS-EMB-105",
    name: "Petal & Vine",
    category: "Floral",
    image: "https://images.pexels.com/photos/7920188/pexels-photo-7920188.jpeg?auto=compress&w=800",
    description: "An airy arrangement of petals and fine vines for a graceful, understated finish.",
    fabrics: "Organza, chiffon, silk",
    timing: "7–10 days"
  },
  {
    code: "CS-EMB-106",
    name: "Soft Gold Buti",
    category: "Minimal",
    image: "https://images.pexels.com/photos/28943474/pexels-photo-28943474/free-photo-of-elegant-woman-in-orange-sari-with-traditional-attire.jpeg?auto=compress&w=800",
    description: "A quiet scattering of golden motifs with just the right amount of detail for a beautifully simple look.",
    fabrics: "Cotton silk, linen, raw silk",
    timing: "5–8 days"
  },
  {
    code: "CS-EMB-107",
    name: "Temple Trail",
    category: "Maggam",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=82&fm=webp",
    description: "Aari-inspired curves and temple motifs, carefully composed for a rich, handcrafted blouse design.",
    fabrics: "Silk, velvet, raw silk",
    timing: "12–16 days"
  },
  {
    code: "CS-EMB-108",
    name: "Saffron Wedding",
    category: "Bridal",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=82&fm=webp",
    description: "A warm bridal palette with intricate accents, tailored to complement your chosen fabric and occasion.",
    fabrics: "Silk, velvet, brocade",
    timing: "12–16 days"
  }
];

const services = [
  {
    icon: "✳",
    name: "Embroidery Design",
    status: "Active",
    description: "Custom thread patterns, aari and maggam work, thoughtful neckline styling, and saree borders made to complement your fabric.",
    meta: "Made to order · Inquire for timing"
  },
  {
    icon: "⌁",
    name: "Stitching",
    status: "Active",
    description: "Made-to-measure blouses, salwar suits, kurtis, gowns, lehengas, and children's occasion wear, with a careful eye for fit.",
    meta: "Made to measure · Fittings by appointment"
  },
  {
    icon: "✂",
    name: "Alterations",
    status: "Active",
    description: "Bring a much-loved garment back to its best with resizing, length adjustments, zipper replacement, shoulder refits, and neat tucks.",
    meta: "Bring your garment in for an assessment"
  },
  {
    icon: "✧",
    name: "Beads & Beadwork",
    status: "Coming Soon",
    description: "Pearl beading, stone chain details, and delicate sequin accents are on their way. Let us know you’re interested.",
    meta: "Join the waitlist for launch updates"
  }
];

const categories = ["All", "Bridal", "Floral", "Minimal", "Mirror Work", "Traditional", "Maggam"];
const app = document.querySelector("#app");
const dialog = document.querySelector("#design-dialog");
const dialogContent = document.querySelector("#dialog-content");
const toast = document.querySelector("#toast");
let currentView = "home";
let activeFilter = "All";
let toastTimeout;
let currentUser = null;
let authInitError = "";

function readStorage(key) {
  try {
    const stored = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(stored) ? stored : [];
  } catch (error) {
    console.error(`Unable to read ${key} from local storage.`, error);
    return [];
  }
}

let favorites = readStorage(STORAGE_KEYS.favorites);
let waitlistJoined = readStorage(STORAGE_KEYS.waitlist).includes("beadwork");

function persistList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch (error) {
    console.error(`Unable to save ${key} to local storage.`, error);
    showToast("Couldn’t save your changes. Please check your browser storage.");
  }
}

function updateSavedCount() {
  document.querySelector("#saved-count").textContent = favorites.length;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 2600);
}

function normalizeIdentity(identity) {
  const value = identity.trim();
  return value.includes("@") ? value.toLowerCase() : value.replace(/\D/g, "");
}

function isValidIdentity(identity) {
  const value = identity.trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return true;
  const digits = value.replace(/\D/g, "");
  return /^\+?[0-9\s()-]+$/.test(value) && digits.length >= 10 && digits.length <= 15;
}

function readAccounts() {
  const raw = localStorage.getItem(STORAGE_KEYS.accounts);
  if (!raw) return [];
  const accounts = JSON.parse(raw);
  if (!Array.isArray(accounts)) {
    throw new Error("Saved account data is invalid. Clear this browser’s site data to start again.");
  }
  return accounts;
}

function randomHex(byteLength) {
  if (!window.crypto || !window.crypto.getRandomValues) {
    throw new Error("Secure sign-in is unavailable in this browser. Use a modern browser over HTTPS.");
  }
  const bytes = new Uint8Array(byteLength);
  window.crypto.getRandomValues(bytes);
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function hashPassword(password, saltHex) {
  if (!window.crypto || !window.crypto.subtle) {
    throw new Error("Secure sign-in is unavailable in this browser. Use a modern browser over HTTPS.");
  }
  const salt = new Uint8Array(saltHex.match(/.{2}/g).map((part) => parseInt(part, 16)));
  const key = await window.crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const result = await window.crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations: PASSWORD_ITERATIONS, hash: "SHA-256" },
    key,
    256
  );
  return Array.from(new Uint8Array(result), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function sameHash(left, right) {
  if (typeof left !== "string" || typeof right !== "string" || left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index += 1) {
    difference |= left.charCodeAt(index) ^ right.charCodeAt(index);
  }
  return difference === 0;
}

function saveAuthSession(account, rememberMe) {
  const session = JSON.stringify({
    userId: account.id,
    expiresAt: rememberMe ? Date.now() + 30 * 24 * 60 * 60 * 1000 : null
  });
  if (rememberMe) {
    localStorage.setItem(STORAGE_KEYS.session, session);
    sessionStorage.removeItem(STORAGE_KEYS.session);
  } else {
    sessionStorage.setItem(STORAGE_KEYS.session, session);
    localStorage.removeItem(STORAGE_KEYS.session);
  }
}

function restoreAuthSession() {
  const remembered = localStorage.getItem(STORAGE_KEYS.session);
  const temporary = sessionStorage.getItem(STORAGE_KEYS.session);
  const raw = remembered || temporary;
  if (!raw) return null;

  const session = JSON.parse(raw);
  if (!session || typeof session.userId !== "string") {
    throw new Error("Saved sign-in state is invalid. Please sign in again.");
  }
  if (typeof session.expiresAt === "number" && session.expiresAt <= Date.now()) {
    localStorage.removeItem(STORAGE_KEYS.session);
    sessionStorage.removeItem(STORAGE_KEYS.session);
    return null;
  }
  return readAccounts().find((account) => account.id === session.userId) || null;
}

function updateAccountControls() {
  const controls = document.querySelector("#account-controls");
  const name = document.querySelector("#account-name");
  controls.hidden = !currentUser;
  name.textContent = currentUser ? currentUser.name.split(/\s+/)[0] : "";
}

function renderAuth(mode = "signin", message = authInitError) {
  const isSignup = mode === "signup";
  currentView = "auth";
  document.body.classList.remove("is-authenticated");
  updateAccountControls();
  app.innerHTML = `
    <section class="page auth-page">
      <div class="auth-layout">
        <div class="auth-visual">
          <img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85&fm=webp" alt="" fetchpriority="high">
          <div class="auth-visual-copy">
            <span class="eyebrow">Custom Stitch · Thumatagere</span>
            <h2>Wear something that feels like you.</h2>
            <p>Discover thoughtful tailoring and traditional embroidery, made with care in Bangarpet.</p>
          </div>
        </div>
        <div class="auth-card">
          <span class="eyebrow">A little more you, in every stitch</span>
          <h1>${isSignup ? "Create your account" : "Welcome back"}</h1>
          <p class="auth-intro">${isSignup ? "Sign up to explore designs, save favourites, and find your perfect fit." : "Sign in to browse the Custom Stitch collection."}</p>
          <div class="auth-tabs" role="tablist" aria-label="Account access">
            <button class="auth-tab ${isSignup ? "" : "active"}" type="button" data-auth-mode="signin" role="tab" aria-selected="${!isSignup}">Sign in</button>
            <button class="auth-tab ${isSignup ? "active" : ""}" type="button" data-auth-mode="signup" role="tab" aria-selected="${isSignup}">Create account</button>
          </div>
          <p class="auth-message" id="auth-message" role="alert" ${message ? "" : "hidden"}>${message || ""}</p>
          ${isSignup ? `
            <form class="auth-form" data-auth-form="signup" novalidate>
              <div class="auth-field">
                <label for="signup-name">Full name</label>
                <input id="signup-name" name="name" type="text" maxlength="60" autocomplete="name" required>
                <span class="field-error" data-field-error="signup-name"></span>
              </div>
              <div class="auth-field">
                <label for="signup-identity">Phone number or email</label>
                <input id="signup-identity" name="identity" type="text" autocomplete="username" required>
                <span class="field-error" data-field-error="signup-identity"></span>
              </div>
              <div class="auth-field">
                <label for="signup-password">Password</label>
                <input id="signup-password" name="password" type="password" autocomplete="new-password" required>
                <span class="field-error" data-field-error="signup-password"></span>
              </div>
              <div class="auth-field">
                <label for="signup-confirm">Confirm password</label>
                <input id="signup-confirm" name="confirmPassword" type="password" autocomplete="new-password" required>
                <span class="field-error" data-field-error="signup-confirm"></span>
              </div>
              <div class="auth-row">
                <label class="remember-label"><input name="remember" type="checkbox"> Remember me</label>
              </div>
              <button class="auth-submit" type="submit">Create account</button>
            </form>` : `
            <form class="auth-form" data-auth-form="signin" novalidate>
              <div class="auth-field">
                <label for="signin-identity">Phone number or email</label>
                <input id="signin-identity" name="identity" type="text" autocomplete="username" required>
                <span class="field-error" data-field-error="signin-identity"></span>
              </div>
              <div class="auth-field">
                <label for="signin-password">Password</label>
                <input id="signin-password" name="password" type="password" autocomplete="current-password" required>
                <span class="field-error" data-field-error="signin-password"></span>
              </div>
              <div class="auth-row">
                <label class="remember-label"><input name="remember" type="checkbox"> Remember me</label>
                <a class="auth-link" href="${whatsappUrl("Hello Custom Stitch, I need help resetting my password.")}" target="_blank" rel="noopener noreferrer">Forgot password?</a>
              </div>
              <button class="auth-submit" type="submit">Sign in</button>
            </form>`}
          <p class="auth-note">Demo access is stored in this browser only. Passwords are hashed locally; use a unique password for this prototype.</p>
        </div>
      </div>
    </section>`;
}

function setAuthMessage(message) {
  const authMessage = document.querySelector("#auth-message");
  if (!authMessage) return;
  authMessage.textContent = message;
  authMessage.hidden = false;
}

function validateAuthForm(form, showAll = false) {
  const isSignup = form.dataset.authForm === "signup";
  const value = (id) => form.querySelector(`#${id}`).value.trim();
  const errors = isSignup
    ? {
      "signup-name": value("signup-name").length > 0 ? "" : "Enter your full name.",
      "signup-identity": isValidIdentity(value("signup-identity")) ? "" : "Enter a valid phone number or email.",
      "signup-password": value("signup-password").length >= 8 ? "" : "Use at least 8 characters.",
      "signup-confirm": value("signup-confirm") === form.querySelector("#signup-password").value ? "" : "Passwords do not match."
    }
    : {
      "signin-identity": isValidIdentity(value("signin-identity")) ? "" : "Enter a valid phone number or email.",
      "signin-password": form.querySelector("#signin-password").value.length > 0 ? "" : "Enter your password."
    };

  let valid = true;
  Object.entries(errors).forEach(([id, error]) => {
    const input = form.querySelector(`#${id}`);
    const hint = form.querySelector(`[data-field-error="${id}"]`);
    const show = Boolean(error) && (showAll || input.dataset.touched === "true");
    input.setAttribute("aria-invalid", show ? "true" : "false");
    hint.textContent = show ? error : "";
    if (error) valid = false;
  });
  return valid;
}

async function handleAuthSubmit(form) {
  if (!validateAuthForm(form, true)) return;
  const submitButton = form.querySelector('[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = form.dataset.authForm === "signup" ? "Creating account..." : "Signing in...";

  try {
    const accounts = readAccounts();
    const identity = form.querySelector('[name="identity"]').value.trim();
    const identityKey = normalizeIdentity(identity);
    let account;

    if (form.dataset.authForm === "signup") {
      if (accounts.some((savedAccount) => savedAccount.identityKey === identityKey)) {
        setAuthMessage("Account already exists. Please sign in.");
        return;
      }
      const salt = randomHex(16);
      account = {
        id: randomHex(16),
        name: form.querySelector('[name="name"]').value.trim(),
        identity,
        identityKey,
        salt,
        passwordHash: await hashPassword(form.querySelector('[name="password"]').value, salt)
      };
      accounts.push(account);
      localStorage.setItem(STORAGE_KEYS.accounts, JSON.stringify(accounts));
    } else {
      account = accounts.find((savedAccount) => savedAccount.identityKey === identityKey);
      const password = form.querySelector('[name="password"]').value;
      const passwordHash = account ? await hashPassword(password, account.salt) : "";
      if (!account || !sameHash(account.passwordHash, passwordHash)) {
        setAuthMessage("Invalid credentials. Please verify your details.");
        return;
      }
    }

    saveAuthSession(account, form.querySelector('[name="remember"]')?.checked);
    currentUser = account;
    authInitError = "";
    document.body.classList.add("is-authenticated");
    updateAccountControls();
    renderView("home");
  } catch (error) {
    console.error("Could not complete local authentication.", error);
    setAuthMessage(error instanceof Error ? error.message : "Could not complete sign in. Please try again.");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = form.dataset.authForm === "signup" ? "Create account" : "Sign in";
  }
}

function signOut() {
  try {
    localStorage.removeItem(STORAGE_KEYS.session);
    sessionStorage.removeItem(STORAGE_KEYS.session);
    currentUser = null;
    renderAuth("signin", "You’ve signed out.");
  } catch (error) {
    console.error("Could not clear the local sign-in state.", error);
    showToast("Couldn’t sign out. Please close this browser tab.");
  }
}

function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function savedDesignsMessage() {
  const codes = designs.filter((design) => favorites.includes(design.code)).map((design) => design.code);
  return `Hi Custom Stitch, I have shortlisted these designs for my stitching: ${codes.join(", ")}. Please check availability.`;
}

function renderHome() {
  const visibleDesigns = designs.filter((design) => {
    if (activeFilter === "Saved") return favorites.includes(design.code);
    return activeFilter === "All" || design.category === activeFilter;
  });
  const savedBar = activeFilter === "Saved" && favorites.length
    ? `<div class="shortlist-bar"><p>${favorites.length} saved ${favorites.length === 1 ? "design" : "designs"} — ready to share with your tailor.</p><a href="${whatsappUrl(savedDesignsMessage())}" target="_blank" rel="noopener noreferrer">Send shortlist via WhatsApp ↗</a></div>`
    : "";
  const cards = visibleDesigns.map((design) => `
    <article class="design-card">
      <div class="design-image-wrap">
        <button class="design-open" data-open-design="${design.code}" aria-label="View ${design.name}">
          <img class="design-image" src="${design.image}" alt="${design.name} design inspiration" loading="lazy">
          <span class="design-tag">${design.category}</span>
          <span class="card-open">View design ↗</span>
        </button>
        <button class="favorite-button ${favorites.includes(design.code) ? "is-saved" : ""}" data-favorite="${design.code}" aria-label="${favorites.includes(design.code) ? "Remove from" : "Add to"} saved designs" aria-pressed="${favorites.includes(design.code)}">♡</button>
      </div>
      <div class="design-info">
        <div><h3>${design.name}</h3><p>${design.category} · embroidery</p></div>
        <span class="design-code">${design.code}</span>
      </div>
    </article>
  `).join("");

  app.innerHTML = `
    <div class="page home-page">
      <section class="hero" aria-label="Custom Stitch introduction">
        <img class="hero-image" src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1800&q=85&fm=webp" alt="" fetchpriority="high">
        <div class="hero-copy">
          <span class="eyebrow">A little more you, in every stitch</span>
          <h1>Made with care.<br>Stitched for you.</h1>
          <p>Thoughtful tailoring and artisan embroidery, made to feel like yours from the very first fitting.</p>
          <a class="button-primary" href="#designs" data-scroll-catalog>Explore our designs <span aria-hidden="true">↘</span></a>
        </div>
        <span class="hero-note">Crafted in Thumatagere, Karnataka</span>
      </section>
      <section class="catalogue" id="designs">
        <div class="section-heading">
          <div><span class="eyebrow">A collection made by hand</span><h2>Find your kind of beautiful</h2></div>
          <p>Each detail is thoughtfully crafted. Find a design you love and let’s make it yours.</p>
        </div>
        <div class="category-row" role="group" aria-label="Filter designs by embroidery style">
          ${categories.map((category) => `<button class="category-pill ${activeFilter === category ? "active" : ""}" data-filter="${category}" aria-pressed="${activeFilter === category}">${category}</button>`).join("")}
          <button class="category-pill ${activeFilter === "Saved" ? "active" : ""}" data-filter="Saved" aria-pressed="${activeFilter === "Saved"}">♡ Saved (${favorites.length})</button>
        </div>
        ${savedBar}
        <div class="design-grid">${cards || `<div class="empty-state"><h3>${activeFilter === "Saved" ? "Your shortlist is waiting" : "A little breathing room"}</h3><p>${activeFilter === "Saved" ? "Save a design with the heart and it’ll be here when you need it." : "We’re adding designs to this collection soon. Try another style."}</p></div>`}</div>
      </section>
    </div>`;
}

function renderServices() {
  app.innerHTML = `
    <section class="page content-page">
      <header class="subheading"><span class="eyebrow">Made for your wardrobe</span><h1>Good work, done with care.</h1><p class="intro">From a treasured blouse to a brand-new occasion look, we bring patient hands and a personal touch to every piece.</p></header>
      <div class="service-grid">${services.map((service) => `
        <article class="service-card">
          <span class="service-icon" aria-hidden="true">${service.icon}</span>
          <div class="service-title-row"><h2>${service.name}</h2>${service.status === "Coming Soon" ? '<span class="coming-soon">Coming soon</span>' : ""}</div>
          <p>${service.description}</p>
          <span class="service-meta">${service.meta}</span>
          ${service.status === "Coming Soon"
            ? `<button class="button-notify" data-waitlist ${waitlistJoined ? "disabled" : ""}>${waitlistJoined ? "✓ You’re on the waitlist!" : "Notify me when available →"}</button>`
            : `<a class="button-primary" href="${whatsappUrl(`Hi Custom Stitch, I would like to inquire about your ${service.name} service.`)}" target="_blank" rel="noopener noreferrer">Inquire on WhatsApp ↗</a>`}
        </article>`).join("")}
      </div>
    </section>`;
}

function renderAbout() {
  app.innerHTML = `
    <section class="page content-page story-layout">
      <img class="story-image" src="https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=1000&q=82&fm=webp" alt="Model wearing a thoughtfully tailored outfit" loading="lazy">
      <div class="story-copy">
        <span class="eyebrow">A neighbourhood atelier</span>
        <h1>Every piece has a story.<br>We help you wear yours.</h1>
        <p class="intro">Custom Stitch is a local tailoring and embroidery shop in Thumatagere, built around a simple belief: the clothes you love should feel as wonderful as they look. Every measurement, cut, and finish gets the time and attention it deserves.</p>
        <div class="feature-list">
          <div class="feature"><span class="feature-mark">✳</span><div><h3>Precision fitting</h3><p>Thoughtful measurements and comfortable fits, shaped around you.</p></div></div>
          <div class="feature"><span class="feature-mark">✳</span><div><h3>Artisan threadwork</h3><p>Hand and machine embroidery finished with patience and care.</p></div></div>
          <div class="feature"><span class="feature-mark">✳</span><div><h3>Local convenience</h3><p>A friendly neighbourhood service, right here in Bangarpet.</p></div></div>
        </div>
        <a class="button-primary" href="${whatsappUrl("Hello Custom Stitch, I’d love to ask about a custom design.")}" target="_blank" rel="noopener noreferrer">Let’s talk about your idea ↗</a>
      </div>
    </section>`;
}

function renderLocation() {
  app.innerHTML = `
    <section class="page content-page">
      <header class="subheading"><span class="eyebrow">We’d love to see you</span><h1>Come by for a fitting.</h1><p class="intro">Bring your fabric, a favourite outfit, or just an idea. We’re here to help you find the right fit.</p></header>
      <div class="location-layout">
        <article class="location-card"><span class="eyebrow">Find our shop</span><h2>Custom Stitch</h2><p>${ADDRESS}</p>
          <div class="hours"><div><strong>Monday – Saturday</strong><span>9:30 am – 8:00 pm</span></div><div><strong>Sunday</strong><span>10:00 am – 2:00 pm</span></div></div>
          <div class="button-row"><a class="button-primary" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Thumatagere, Bangarpet, Karnataka 563114")}" target="_blank" rel="noopener noreferrer">Get directions ↗</a><button class="button-secondary" data-copy-address>Copy address</button></div>
        </article>
        <div class="map-panel"><div><div class="map-pin" aria-hidden="true"><span>⌖</span></div><h2>Thumatagere, Bangarpet</h2><p>Karnataka, India</p><a class="button-secondary" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Thumatagere, Bangarpet, Karnataka 563114")}" target="_blank" rel="noopener noreferrer">Open in Google Maps ↗</a></div></div>
      </div>
    </section>`;
}

function renderContact() {
  app.innerHTML = `
    <section class="page content-page">
      <header class="subheading"><span class="eyebrow">We’re just a message away</span><h1>Let’s make something lovely.</h1><p class="intro">A design caught your eye? Need a little advice before you visit? We’re happy to help you figure out the details.</p></header>
      <div class="contact-panel">
        <div class="contact-copy"><span class="eyebrow">Your next favourite outfit starts here</span><h2>Tell us what you have in mind.</h2><p>Share a design, ask about timing, or simply say hello. We’ll get back to you on WhatsApp.</p><a class="button-primary" href="${whatsappUrl("Hello Custom Stitch, I would like to make an inquiry.")}" target="_blank" rel="noopener noreferrer">WhatsApp us for inquiry ↗</a></div>
        <div class="contact-links"><small>Prefer a call?</small><a href="tel:+917676075208">+91 76760 75208</a><small>Visit our shop</small><a href="#" data-view="location">Thumatagere, Bangarpet ↗</a></div>
      </div>
    </section>`;
}

function renderView(view) {
  if (!currentUser) {
    renderAuth();
    return;
  }
  document.body.classList.add("is-authenticated");
  updateAccountControls();
  currentView = view;
  document.querySelectorAll("[data-view]").forEach((item) => {
    item.classList.toggle("active", item.dataset.view === view);
  });
  if (view === "home") renderHome();
  else if (view === "services") renderServices();
  else if (view === "about") renderAbout();
  else if (view === "location") renderLocation();
  else if (view === "contact") renderContact();
  else {
    app.innerHTML = `<section class="page content-page not-found"><span class="eyebrow">Page not found</span><h1>Let’s get you back.</h1><button class="button-primary" data-view="home">Back to designs</button></section>`;
    currentView = "home";
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openDesign(code) {
  const design = designs.find((item) => item.code === code);
  if (!design) return;
  const isSaved = favorites.includes(code);
  const message = `Hi Custom Stitch, I'm interested in embroidery design ${design.name} (Code: ${design.code}). Could you share pricing and turnaround time?`;
  dialogContent.innerHTML = `
    <div class="dialog-grid">
      <div class="dialog-image-wrap"><img class="dialog-image" src="${design.image}" alt="${design.name} design inspiration"></div>
      <div class="dialog-details">
        <span class="design-tag">${design.category}</span>
        <h2>${design.name}</h2><span class="dialog-code">${design.code} · CUSTOM EMBROIDERY</span>
        <p>${design.description}</p>
        <div class="dialog-detail-list"><div><span>Recommended fabrics</span><strong>${design.fabrics}</strong></div><div><span>Estimated turnaround</span><strong>${design.timing}</strong></div><div><span>Pricing</span><strong>Inquire for a quote</strong></div></div>
        <a class="button-primary" href="${whatsappUrl(message)}" target="_blank" rel="noopener noreferrer">Inquire about this design ↗</a>
        <button class="dialog-favorite" data-favorite="${code}" aria-pressed="${isSaved}">${isSaved ? "♥ Remove from saved designs" : "♡ Save this design"}</button>
      </div>
    </div>`;
  if (!dialog.open) dialog.showModal();
}

function toggleFavorite(code) {
  favorites = favorites.includes(code) ? favorites.filter((item) => item !== code) : [...favorites, code];
  persistList(STORAGE_KEYS.favorites, favorites);
  updateSavedCount();
  if (currentView === "home") renderHome();
  if (dialog.open) openDesign(code);
}

async function copyAddress() {
  try {
    await navigator.clipboard.writeText(ADDRESS);
    showToast("Address copied to clipboard");
  } catch (error) {
    console.error("Could not copy the shop address.", error);
    showToast("Couldn’t copy address. Please copy it manually.");
  }
}

document.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;

  const authTab = target.closest("[data-auth-mode]");
  if (authTab) {
    authInitError = "";
    renderAuth(authTab.dataset.authMode);
    return;
  }
  if (target.closest("[data-sign-out]")) {
    signOut();
    return;
  }

  const viewLink = target.closest("[data-view]");
  if (viewLink) {
    event.preventDefault();
    const filter = viewLink.dataset.filter;
    if (filter) {
      activeFilter = filter;
      renderView("home");
    } else {
      renderView(viewLink.dataset.view);
    }
    return;
  }
  const favoriteButton = target.closest("[data-favorite]");
  if (favoriteButton) {
    event.preventDefault();
    event.stopPropagation();
    toggleFavorite(favoriteButton.dataset.favorite);
    return;
  }
  const designButton = target.closest("[data-open-design]");
  if (designButton) {
    openDesign(designButton.dataset.openDesign);
    return;
  }
  const filterButton = target.closest("[data-filter]");
  if (filterButton) {
    activeFilter = filterButton.dataset.filter;
    renderHome();
    return;
  }
  if (target.closest("[data-close-dialog]")) {
    dialog.close();
    return;
  }
  if (target.closest("[data-waitlist]")) {
    if (!waitlistJoined) {
      waitlistJoined = true;
      persistList(STORAGE_KEYS.waitlist, ["beadwork"]);
      renderServices();
      showToast("You’re on the beadwork waitlist!");
    }
    return;
  }
  if (target.closest("[data-copy-address]")) {
    copyAddress();
    return;
  }
  if (target.closest("[data-scroll-catalog]")) {
    event.preventDefault();
    document.querySelector("#designs")?.scrollIntoView({ behavior: "smooth" });
  }
});

document.addEventListener("input", (event) => {
  const input = event.target instanceof HTMLInputElement ? event.target : null;
  const form = input?.closest("[data-auth-form]");
  if (!input || !form) return;
  input.dataset.touched = "true";
  validateAuthForm(form);
  const message = document.querySelector("#auth-message");
  if (message) message.hidden = true;
});

document.addEventListener("submit", (event) => {
  const form = event.target instanceof HTMLFormElement ? event.target : null;
  if (!form || !form.matches("[data-auth-form]")) return;
  event.preventDefault();
  handleAuthSubmit(form);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && dialog.open) dialog.close();
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

document.querySelector("#year").textContent = new Date().getFullYear();
updateSavedCount();
try {
  currentUser = restoreAuthSession();
  if (currentUser) document.body.classList.add("is-authenticated");
} catch (error) {
  console.error("Could not restore the local sign-in state.", error);
  authInitError = error instanceof Error ? error.message : "Could not restore your sign-in. Please sign in again.";
}
if (currentUser) renderView("home");
else renderAuth();
