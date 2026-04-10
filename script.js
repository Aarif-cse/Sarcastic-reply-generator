/* ============================================================
   HINGLISH HUMOR ENGINE — script.js
   Sarcasm Reply Generator + Dark Humor Joke Generator
   ============================================================ */

// ─── SARCASM TEMPLATES (80+ entries) ────────────────────────

const sarcasmTemplates = {
  greeting: [
    "Haan haan {text}, celebrity aa gaya finally.",
    "Aaj bada yaad aa gaya mujhe, {text} bol diya.",
    "Oh {text}! Kahin se sun liya lagta hai ki main free hoon.",
    "Arre waah, {text}? Aaj chand se utar ke aaye ho kya?",
    "{text}? Bhai, itni formality? Kya chahiye seedha bol.",
    "Oh {text}! Main toh wait hi kar raha tha poore din.",
    "{text}? Matlab aaj koi kaam nahi hai isliye yaad aa gaya.",
    "Wow {text}! Lagta hai WiFi khatam hone wala hai isliye jaldi bol diya.",
    "{text}? Kya baat hai, aaj toh sacchi wali greeting mil gayi!",
    "Arre {text}! Sapne mein bhi nahi socha tha tu message karega.",
    "{text}? Achha ji, main toh soch raha tha number block ho gaya.",
    "Oho {text}! Koi miracle hua hai aaj lagta hai.",
    "{text}? Matlab kuch maangna hai, seedha bol na bhai.",
    "Wow {text}! Itna pyaar? Pakka koi kaam nikalna hai.",
    "{text} wapas? Main toh samjha tha tu mars chala gaya.",
    "Oh {text}! Yeh lo, carpet bichha deta hoon tumhare liye.",
    "Arre {text}! Kahan the itne din? Jail se chhoot ke aaye ho?",
    "Oh {text}! Lagta hai aaj Mercury retrograde nahi hai.",
    "{text}? Bhai emotional mat kar, seedha kaam ki baat kar.",
    "Haan {text}, bol kya chahiye — kidney ya liver?"
  ],
  question: [
    "{text} Tumhe kya lagta hai main free ka Google hoon?",
    "Matlab {text} Khud sochna band kar diya kya?",
    "{text} Bhai, yeh question poochne ke liye tune data waste kiya?",
    "Hmm {text} Ruk, apne aliens se pooch ke batata hoon.",
    "{text} Sach mein pooch raha hai ya mazaak?",
    "{text} Main batau? Sure, mera consulting fee ₹500/hr hai.",
    "Interesting... {text} Google pe search karne se darr lagta hai kya?",
    "{text} Bhai, mujhe kya pata — main toh sirf sarcasm generator hoon.",
    "{text} Wah, yeh toh Nobel Prize winning question hai!",
    "Hmm {text} Thoda aur context de, main clairvoyant nahi hoon.",
    "{text} Arre yaar Wikipedia kholo, mujhe kyu pareshan karte ho?",
    "Oh really, {text} Apne common sense se pooch le na pehle.",
    "{text} Jab tak main sochoon tab tak tu next question ready rakh.",
    "{text} Bhai serious hai? Main tera Alexa nahi hoon.",
    "Wow {text} Yeh question toh PhD level ka tha, respect.",
    "{text} Matlab ab main tutor, mentor, aur advisor sab hoon?",
    "{text} Bhai, yeh mujhse nahi hoga — meri pay grade se upar hai.",
    "Tu sach mein {text} — matlab brain ne aaj chutti li hai.",
    "{text} Achha yeh bhi mujhe hi batana padega, waah.",
    "{text} Kya baat hai, aaj 20 questions khel rahe hain!"
  ],
  emotion: [
    "Aww {text}, itni struggle... documentary bana du?",
    "{text}? Breaking news bana du kya?",
    "Oh no {text}! Ruk tissue bhej raha hoon drone se.",
    "{text}? Matlab Netflix aur overthinking combo chal raha hai.",
    "Bechara {text}... duniya ka sabse bada victim tu hi hai.",
    "Arre {text}? Welcome to the club, yahan sab aise hi hain.",
    "{text}? Bhai chill, yeh phase hai — 10 saal se mera bhi chal raha hai.",
    "Oh {text}! Motivational speaker bhejoon ya therapist?",
    "{text}? Sach mein? Ya phir attention chahiye thoda sa?",
    "{text}... Ruk GoFundMe page bana deta hoon tere liye.",
    "Haan haan {text}... aur kuch? Award ceremony kab hai?",
    "{text}? Same bhai same — par main rota chup ke.",
    "Oh {text}! Main toh soch raha tha tu robot hai, feelings bhi hain!",
    "{text}? Join the queue bhai, yahan sab depressed premium hain.",
    "Matlab {text}? Ruk Instagram story daal de, log sympathy denge.",
    "{text}? Aww, tujhe hug chahiye ya reality check?",
    "Oh {text}! Lagta hai aaj universe ne tera hi target kiya hai.",
    "{text}? Duniya jal rahi hai aur tu {text} bol raha hai.",
    "Arre {text}! Mujhe aisa lagta hai tu anime ka main character hai.",
    "{text}? Main bhi hoon bhai, par mera PR team better hai."
  ],
  general: [
    "Wow {text}, Nobel Prize confirm hai tumhara.",
    "{text}... sunke meri life complete ho gayi.",
    "Matlab {text}? Bhai, tera confidence toh next level hai.",
    "{text}? Yeh baat tune badi himmat se boli.",
    "Achha {text}... isko sunke main 2 minute ke liye chup ho gaya.",
    "Oh {text}! Thanks, aaj ka comedy quota poora ho gaya.",
    "{text}? Matlab seriously? Koi rok nahi raha tha tujhe?",
    "Bhai {text}... main toh bas yahi sunne ke liye paida hua tha.",
    "Wow {text}! Tujhe stand-up try karna chahiye, seriously.",
    "{text}? Noted. Ab isko ignore karne ka time aa gaya.",
    "Oh accha {text}? Mujhe laga koi important baat karni hai.",
    "{text}... bhai tujhe koi batata nahi hai kya?",
    "Haan {text}, you're absolutely right — said no one ever.",
    "{text}? Bhai, mujhe lagta hai tu apne time se 10 saal aage hai.",
    "Oh {text}! Classic. Bilkul classic move.",
    "{text}? Suno, kahin se toh clapping ki awaaz aa rahi hai... oh wait, nahi.",
    "Matlab {text} bol ke tu hero feel kar raha hai? Nice nice.",
    "{text}... honestly bhai, speechless hoon — but not in a good way.",
    "Achha {text}, ruk zara — let me pretend I care.",
    "{text}? Noted, filed, aur successfully ignored.",
    "Bhai {text}? Yeh toh Twitter pe bhi nahi chalega.",
    "{text}... said literally no one in history ever.",
    "Oh {text}? Mujhe toh laga tu wise baatein karega aaj.",
    "Hmmm {text}, interesting — jaise ki bilkul nahi.",
    "{text}? Ruk abhi World Record committee ko call karta hoon."
  ]
};

// Optional filler words spliced in randomly
const fillers = [
  "seriously", "matlab", "sach mein", "bhai", "yaar",
  "honestly", "bro", "literally", "legit", "like"
];

// ─── DARK HUMOR DATA (50+ entries) ─────────────────────────

const setups = [
  "Life ne mujhe ek cheez sikhayi",
  "Log kehte hain mehnat rang laati hai",
  "Maine socha life simple hogi",
  "Sab bolte hain positive socho",
  "Mujhe laga sab theek ho jayega",
  "Bachpan mein socha tha bada hoke sab sorted hoga",
  "Sab kehte the ki time sab theek kar deta hai",
  "Pehle socha tha ki adulting easy hoga",
  "Mujhe laga tha struggle temporary hai",
  "Sab bolte hain ki happiness free hai",
  "Life mein ek rule seekha hai",
  "Pehle lagta tha ki sab fair hota hai",
  "Career advice sab dete hain",
  "Sab kehte hain ki patience rakh",
  "Log bolte hain follow your passion",
  "Mujhe laga tha growing up fun hoga",
  "Pehle socha tha ki dreams sach hote hain",
  "Sab bolte hain self-care karo",
  "Mujhe bola gaya tha focus karo",
  "Life ne bola tha ki surprise dunga"
];

const punchlines = [
  "aur ab regret bhi premium version mein aata hai.",
  "bas mera hi rang invisible nikla.",
  "par life ne bola plot twist abhi baaki hai.",
  "aur negativity permanent ho gayi.",
  "par 'theek' ka matlab change ho gaya.",
  "socha tha wrong hai, reality ne confirm kar diya.",
  "par time ne bas wrinkles diye.",
  "par adulting ne depression complimentary de diya.",
  "turns out struggle ek subscription service hai.",
  "par happiness ne bola mera budget mein nahi aata.",
  "koi follow karta nahi, bas wahi khada reh jata hai.",
  "par patience ki bhi limit hoti hai, just like my bank balance.",
  "lekin passion ne bola 'bro main broke hoon'.",
  "bas rent, stress, aur overthinking mila.",
  "aur alarm bajne ke baad sab zahar ho jata hai.",
  "par self-care ka bill bhi aata hai.",
  "focus kiya toh anxiety focus kar li.",
  "aur surprise tha — disappointment.",
  "par fairness sirf skin cream mein milti hai.",
  "par koi sunta nahi, sab bas gyaan dete hain."
];

const singleJokes = [
  "Zindagi itni bhi buri nahi thi, bas expectations zyada thi.",
  "Main theek hoon, bas definition change ho gayi.",
  "Sab theek chal raha tha, phir reality aa gayi.",
  "Life mein plot twist itne hain ki Netflix bhi sharma jaye.",
  "Main positive hoon — ki sab negative hoga.",
  "Mujhe motivation chahiye? Bhai, mujhe salary chahiye.",
  "Happiness is overrated, WiFi is underrated.",
  "Savings account hai, par usme bas hope hai.",
  "Main hustle culture mein nahi hoon, main survival culture mein hoon.",
  "Mujhe lagta tha 25 tak settled ho jaunga. Ha. Ha. Ha.",
  "Self-care matlab 3 baje tak phone chalana aur phir regret karna.",
  "Consistency hai meri life mein — consistently confused.",
  "Alarm subah motivate karta hai — ki phir ek din survive karna hai.",
  "Main apni life ka director hoon — par genre comedy se tragedy ho gayi.",
  "Mujhe bola gaya tha be yourself... worst advice ever.",
  "Sab bolte hain tera time aayega — bhai, mera time zone hi alag hai.",
  "Work-life balance? More like work-work-regret balance.",
  "Meri mental health ka status: buffering since 2020.",
  "Gym jaana hai, par bed se uthna first level boss fight hai.",
  "Main khush hoon — terms and conditions apply."
];

// ─── STATE ──────────────────────────────────────────────────

let currentMode = "sarcasm";   // "sarcasm" | "dark"
let lastOutput = "";
let lastType = "";             // to support regenerate
let favorites = JSON.parse(localStorage.getItem("hh_favorites") || "[]");

// ─── DOM REFS ───────────────────────────────────────────────

const $ = (sel) => document.querySelector(sel);
const tabSarcasm    = $("#tabSarcasm");
const tabDark       = $("#tabDark");
const inputSection  = $("#inputSection");
const userInput     = $("#userInput");
const charCount     = $("#charCount");
const btnGenerate   = $("#btnGenerate");
const btnGenerateText = $("#btnGenerateText");
const btnRandom     = $("#btnRandom");
const outputCard    = $("#outputCard");
const outputLabel   = $("#outputLabel");
const outputText    = $("#outputText");
const btnCopy       = $("#btnCopy");
const btnRegenerate = $("#btnRegenerate");
const btnFavorite   = $("#btnFavorite");
const favIcon       = $("#favIcon");
const btnShare      = $("#btnShare");
const themeToggle   = $("#themeToggle");
const themeIcon     = $("#themeIcon");
const favSection    = $("#favoritesSection");
const favList       = $("#favoritesList");
const btnClearFavs  = $("#btnClearFavorites");
const toast         = $("#toast");

// ─── HELPERS ────────────────────────────────────────────────

function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function maybeAddFiller(text) {
  if (Math.random() < 0.3) {
    return randomFrom(fillers) + ", " + text;
  }
  return text;
}

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.remove("hidden");
  requestAnimationFrame(() => toast.classList.add("visible"));
  setTimeout(() => {
    toast.classList.remove("visible");
    setTimeout(() => toast.classList.add("hidden"), 300);
  }, 2000);
}

// ─── SARCASM GENERATOR ─────────────────────────────────────

function classifyInput(text) {
  const lower = text.toLowerCase().trim();
  const greet = ["hello", "hi", "hey", "hola", "namaste", "yo", "sup", "howdy", "kaise ho", "kya haal"];
  const emo   = ["tired", "bored", "sad", "thak", "bore", "dukhi", "alone", "akela", "stress", "depressed", "anxiety", "overthink"];

  if (greet.some(w => lower.includes(w))) return "greeting";
  if (lower.includes("?")) return "question";
  if (emo.some(w => lower.includes(w))) return "emotion";
  return "general";
}

function generateSarcasm(input) {
  if (!input || input.trim() === "") {
    return "Kuch likh bhi do, mind read karne ka feature abhi add nahi hua.";
  }

  const cleaned = input.trim();
  const type = classifyInput(cleaned);
  const templates = sarcasmTemplates[type];
  let reply = randomFrom(templates).replace(/\{text\}/g, cleaned);
  reply = maybeAddFiller(reply);

  // Occasionally return two-liner for variation
  if (Math.random() < 0.2) {
    const bonus = randomFrom(sarcasmTemplates.general).replace(/\{text\}/g, cleaned);
    reply += "\n" + bonus;
  }

  return reply;
}

// ─── DARK HUMOR GENERATOR ──────────────────────────────────

function generateDarkJoke() {
  if (Math.random() < 0.65) {
    return randomFrom(setups) + "... " + randomFrom(punchlines);
  } else {
    return randomFrom(singleJokes);
  }
}

// ─── OUTPUT DISPLAY ─────────────────────────────────────────

function showOutput(text, label) {
  lastOutput = text;
  outputText.textContent = text;
  outputLabel.textContent = label;
  outputCard.classList.remove("hidden");

  // Re-trigger animation
  outputCard.style.animation = "none";
  void outputCard.offsetHeight;  // reflow
  outputCard.style.animation = "";

  // Reset favorite icon
  favIcon.textContent = favorites.includes(text) ? "❤️" : "🤍";
}

// ─── TAB SWITCHING ──────────────────────────────────────────

function switchTab(mode) {
  currentMode = mode;

  tabSarcasm.classList.toggle("active", mode === "sarcasm");
  tabDark.classList.toggle("active", mode === "dark");

  if (mode === "sarcasm") {
    inputSection.classList.remove("collapsed");
    btnGenerateText.textContent = "Generate Sarcasm";
  } else {
    inputSection.classList.add("collapsed");
    btnGenerateText.textContent = "Generate Dark Joke";
  }
}

tabSarcasm.addEventListener("click", () => switchTab("sarcasm"));
tabDark.addEventListener("click", () => switchTab("dark"));

// ─── GENERATE BUTTON ───────────────────────────────────────

btnGenerate.addEventListener("click", () => {
  if (currentMode === "sarcasm") {
    const result = generateSarcasm(userInput.value);
    showOutput(result, "😏 Sarcastic Reply");
  } else {
    const result = generateDarkJoke();
    showOutput(result, "🖤 Dark Humor");
  }
});

// Keyboard shortcut — Enter to generate
userInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    btnGenerate.click();
  }
});

// ─── RANDOM BUTTON ──────────────────────────────────────────

btnRandom.addEventListener("click", () => {
  if (Math.random() < 0.5) {
    const randomInputs = [
      "I'm tired", "hello bro", "what's up?", "bored ho gaya",
      "kya kar rahe ho?", "life sucks", "sad vibes", "hi there",
      "mujhe help chahiye", "stress ho raha hai", "yeh kya ho raha hai?",
      "main genius hoon", "sab meri galti hai", "mujhe neend aa rahi hai"
    ];
    const result = generateSarcasm(randomFrom(randomInputs));
    showOutput(result, "😏 Random Sarcasm");
  } else {
    const result = generateDarkJoke();
    showOutput(result, "🖤 Random Dark Joke");
  }
});

// ─── CHAR COUNT ─────────────────────────────────────────────

userInput.addEventListener("input", () => {
  charCount.textContent = `${userInput.value.length}/200`;
});

// ─── COPY ───────────────────────────────────────────────────

btnCopy.addEventListener("click", () => {
  if (!lastOutput) return;
  navigator.clipboard.writeText(lastOutput).then(() => {
    showToast("📋 Copied to clipboard!");
  }).catch(() => {
    // Fallback
    const ta = document.createElement("textarea");
    ta.value = lastOutput;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast("📋 Copied!");
  });
});

// ─── REGENERATE ─────────────────────────────────────────────

btnRegenerate.addEventListener("click", () => {
  if (currentMode === "sarcasm") {
    const result = generateSarcasm(userInput.value);
    showOutput(result, "😏 Sarcastic Reply");
  } else {
    const result = generateDarkJoke();
    showOutput(result, "🖤 Dark Humor");
  }
});

// ─── FAVORITES ──────────────────────────────────────────────

function saveFavorites() {
  localStorage.setItem("hh_favorites", JSON.stringify(favorites));
}

function renderFavorites() {
  if (favorites.length === 0) {
    favSection.classList.add("hidden");
    return;
  }
  favSection.classList.remove("hidden");
  favList.innerHTML = "";
  favorites.forEach((fav, i) => {
    const li = document.createElement("li");
    li.className = "fav-item";
    li.innerHTML = `
      <span class="fav-item-text">${fav.replace(/\n/g, "<br>")}</span>
      <button class="fav-remove" data-index="${i}" title="Remove">✕</button>
    `;
    favList.appendChild(li);
  });
}

btnFavorite.addEventListener("click", () => {
  if (!lastOutput) return;
  const idx = favorites.indexOf(lastOutput);
  if (idx > -1) {
    favorites.splice(idx, 1);
    favIcon.textContent = "🤍";
    showToast("Removed from favorites.");
  } else {
    favorites.unshift(lastOutput);
    favIcon.textContent = "❤️";
    showToast("❤️ Saved to favorites!");
  }
  saveFavorites();
  renderFavorites();
});

favList.addEventListener("click", (e) => {
  const btn = e.target.closest(".fav-remove");
  if (!btn) return;
  const idx = parseInt(btn.dataset.index, 10);
  favorites.splice(idx, 1);
  saveFavorites();
  renderFavorites();
  showToast("Favorite removed.");
});

btnClearFavs.addEventListener("click", () => {
  favorites = [];
  saveFavorites();
  renderFavorites();
  showToast("All favorites cleared.");
});

// Initial render
renderFavorites();

// ─── SHARE ──────────────────────────────────────────────────

btnShare.addEventListener("click", () => {
  if (!lastOutput) return;
  if (navigator.share) {
    navigator.share({
      title: "Hinglish Humor",
      text: lastOutput
    }).catch(() => {});
  } else {
    // Fallback: copy
    navigator.clipboard.writeText(lastOutput).then(() => {
      showToast("📤 Copied for sharing!");
    });
  }
});

// ─── DARK MODE TOGGLE ──────────────────────────────────────

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("hh_theme", theme);
}

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

// Restore saved theme
const savedTheme = localStorage.getItem("hh_theme") || "dark";
applyTheme(savedTheme);
