/**
 * BoliKhata — Voice-First Udhaar & Billing Engine for Indian Kirana Stores
 * Zero external API keys required: uses browser Web Speech API + local Hinglish NLP parser.
 */

// Standard Indian Kirana Grocery Price Catalog (INR per unit)
const GROCERY_CATALOG = [
  { keys: ["chini", "cheeni", "sugar", "shakkar"], name: "Chini (Sugar)", unit: "kg", price: 46 },
  { keys: ["chai", "chai patti", "tea", "patti"], name: "Chai Patti (Tea)", unit: "packet", price: 65 },
  { keys: ["aata", "atta", "flour", "gehu"], name: "Aata (Wheat Flour)", unit: "kg", price: 42 },
  { keys: ["chawal", "rice"], name: "Chawal (Rice)", unit: "kg", price: 58 },
  { keys: ["dal", "daal", "toor", "arhar"], name: "Toor Dal", unit: "kg", price: 145 },
  { keys: ["tel", "oil", "refined", "sarson"], name: "Cooking Oil", unit: "liter", price: 135 },
  { keys: ["doodh", "milk"], name: "Doodh (Milk)", unit: "liter", price: 64 },
  { keys: ["namak", "salt"], name: "Namak (Salt)", unit: "packet", price: 28 },
  { keys: ["biscuit", "biskut", "parle"], name: "Biscuit Pack", unit: "packet", price: 20 },
  { keys: ["sabun", "soap"], name: "Bath Soap", unit: "piece", price: 35 },
  { keys: ["masala", "haldi", "mirchi"], name: "Spice Pack", unit: "packet", price: 50 },
  { keys: ["anda", "ande", "egg", "eggs"], name: "Eggs", unit: "piece", price: 7 }
];

// Hinglish & Hindi Spoken Number Dictionary
const NUMBER_WORDS = {
  "paav": 0.25,
  "pav": 0.25,
  "quarter": 0.25,
  "aadha": 0.5,
  "adha": 0.5,
  "half": 0.5,
  "ek": 1,
  "one": 1,
  "dedh": 1.5,
  "do": 2,
  "two": 2,
  "dhai": 2.5,
  "teen": 3,
  "three": 3,
  "char": 4,
  "chaar": 4,
  "four": 4,
  "paanch": 5,
  "panch": 5,
  "five": 5,
  "chhe": 6,
  "six": 6,
  "saat": 7,
  "seven": 7,
  "aath": 8,
  "eight": 8,
  "nau": 9,
  "nine": 9,
  "das": 10,
  "ten": 10
};

// Default Seed Data for Instant Demo
const INITIAL_CUSTOMERS = {
  "Ramesh": { name: "Ramesh", balance: 320, lastItems: "2kg Aata, 1L Oil", updatedAt: "Today, 9:15 AM" },
  "Priya": { name: "Priya", balance: 185, lastItems: "1kg Toor Dal, 1 Salt", updatedAt: "Yesterday" },
  "Suresh": { name: "Suresh", balance: 640, lastItems: "5kg Rice, 2kg Chini", updatedAt: "2 days ago" }
};

const INITIAL_HISTORY = [
  { text: "Ramesh: +₹140 (2kg Aata, 1 Salt)", time: "09:15 AM", type: "credit" },
  { text: "Suresh: Paid ₹300 cash", time: "Yesterday", type: "payment" }
];

// Application State
let customers = JSON.parse(localStorage.getItem("bolikhata_customers")) || structuredClone(INITIAL_CUSTOMERS);
let history = JSON.parse(localStorage.getItem("bolikhata_history")) || structuredClone(INITIAL_HISTORY);
let pendingEntry = null;
let ttsEnabled = true;
let isListening = false;
let recognition = null;

// DOM Elements
const micBtn = document.getElementById("micBtn");
const micLabel = document.getElementById("micLabel");
const statusBadge = document.getElementById("statusBadge");
const waveform = document.getElementById("waveform");
const transcriptInput = document.getElementById("transcriptInput");
const parseBtn = document.getElementById("parseBtn");
const assistantReply = document.getElementById("assistantReply");
const confirmCard = document.getElementById("confirmCard");
const confirmTitle = document.getElementById("confirmTitle");
const confirmType = document.getElementById("confirmType");
const confirmDetails = document.getElementById("confirmDetails");
const confirmYesBtn = document.getElementById("confirmYesBtn");
const confirmNoBtn = document.getElementById("confirmNoBtn");
const ledgerList = document.getElementById("ledgerList");
const txHistory = document.getElementById("txHistory");
const totalUdhaarStat = document.getElementById("totalUdhaarStat");
const customerCountStat = document.getElementById("customerCountStat");
const txCountStat = document.getElementById("txCountStat");
const langSelect = document.getElementById("langSelect");
const toggleTtsBtn = document.getElementById("toggleTtsBtn");
const resetDemoBtn = document.getElementById("resetDemoBtn");
const waModal = document.getElementById("waModal");
const waMessageText = document.getElementById("waMessageText");
const copyWaBtn = document.getElementById("copyWaBtn");
const openWaLink = document.getElementById("openWaLink");
const closeModalBtn = document.getElementById("closeModalBtn");

// Initialize Web Speech Recognition (Zero API keys required)
function initSpeechRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    setReply("Browser voice input unavailable here. Use the sample voice buttons or type below!", true);
    return;
  }

  recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.lang = langSelect.value;

  recognition.onstart = () => {
    isListening = true;
    micBtn.classList.add("active");
    waveform.classList.add("active");
    micLabel.textContent = "Sun raha hoon... (Listening)";
    statusBadge.textContent = "Listening";
    statusBadge.className = "badge listening";
  };

  recognition.onresult = (event) => {
    let transcript = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      transcript += event.results[i].transcript;
    }
    transcriptInput.value = transcript;
  };

  recognition.onerror = (event) => {
    stopListeningUI();
    setReply(`Audio unclear (${event.error}). Please speak again or tap a sample command below.`, true);
  };

  recognition.onend = () => {
    stopListeningUI();
    const spokenText = transcriptInput.value.trim();
    if (spokenText) {
      handleSpokenInput(spokenText);
    }
  };
}

function stopListeningUI() {
  isListening = false;
  micBtn.classList.remove("active");
  waveform.classList.remove("active");
  micLabel.textContent = "Bolo (Tap to Speak)";
  statusBadge.textContent = "Ready to Listen";
  statusBadge.className = "badge idle";
}

// Text-to-Speech Confirmation
function speakReply(text) {
  if (!ttsEnabled || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = langSelect.value;
  utterance.rate = 1.02;
  window.speechSynthesis.speak(utterance);
}

function setReply(text, isWarning = false) {
  assistantReply.textContent = text;
  assistantReply.className = isWarning ? "assistant-reply warning" : "assistant-reply";
  speakReply(text);
}

// Parse Hinglish / Indian English Voice Command
function parseVoiceCommand(rawText) {
  const clean = rawText.trim();
  const lower = clean.toLowerCase();

  // Check if user is confirming or canceling an existing pending entry
  if (pendingEntry) {
    if (/\b(haan|han|confirm|save|theek|ok|yes)\b/.test(lower)) {
      return { intent: "confirm_pending" };
    }
    if (/\b(ruko|galat|cancel|nahi|undo|no)\b/.test(lower)) {
      return { intent: "cancel_pending" };
    }
  }

  // Extract Customer Name (First capitalized word or word before "ke khate", "ne", "ka")
  let customerName = null;
  const namePattern = /^([a-zA-Z]+)\s+(?:ke|ka|ki|ne|account|khate)/i;
  const match = clean.match(namePattern);
  if (match && match[1]) {
    customerName = capitalize(match[1]);
  } else {
    const firstWord = clean.split(/\s+/)[0].replace(/[^a-zA-Z]/g, "");
    if (firstWord && firstWord.length > 2 && !["add", "give", "ek", "do"].includes(firstWord.toLowerCase())) {
      customerName = capitalize(firstWord);
    }
  }

  if (!customerName) {
    return { error: "Customer ka naam samajh nahi aaya. Kripya naam ke saath bolein, jaise: 'Ramesh ke khate mein 2 kilo chini'." };
  }

  // Detect Payment ("jama", "paid", "diye", "received") vs Udhaar Credit
  const isPayment = /\b(jama|paid|diye|diya|payment|received|wapas)\b/.test(lower);
  if (isPayment) {
    const amountMatch = lower.match(/(\d+(?:\.\d+)?)/);
    const amount = amountMatch ? parseFloat(amountMatch[1]) : 0;
    if (!amount || amount <= 0) {
      return { error: `${customerName} ne kitne rupaye jama kiye? Kripya amount bolein.` };
    }
    return {
      intent: "payment",
      customer: customerName,
      amount,
      summary: `Cash Payment Received: ₹${amount}`
    };
  }

  // Extract Grocery Items & Quantities
  const tokens = lower.replace(/[,.-]/g, " ").split(/\s+/);
  const parsedItems = [];
  let totalAmount = 0;

  GROCERY_CATALOG.forEach((product) => {
    for (const key of product.keys) {
      const idx = tokens.indexOf(key);
      if (idx !== -1) {
        // Look up to 2 tokens before the item name for quantity
        let qty = 1;
        for (let offset = 1; offset <= 2; offset++) {
          const prev = tokens[idx - offset];
          if (!prev) continue;
          if (!isNaN(parseFloat(prev))) {
            qty = parseFloat(prev);
            break;
          }
          if (NUMBER_WORDS[prev] !== undefined) {
            qty = NUMBER_WORDS[prev];
            break;
          }
        }
        const lineTotal = Math.round(qty * product.price);
        totalAmount += lineTotal;
        parsedItems.push({
          name: product.name,
          qty,
          unit: product.unit,
          lineTotal
        });
        break;
      }
    }
  });

  // Fallback if user spoke a direct rupee amount for credit
  if (parsedItems.length === 0) {
    const directRupees = lower.match(/(\d+)\s*(?:rupaye|rupees|rs)/);
    if (directRupees) {
      const amt = parseInt(directRupees[1], 10);
      return {
        intent: "credit",
        customer: customerName,
        items: [{ name: "General Kirana Items", qty: 1, unit: "bill", lineTotal: amt }],
        amount: amt,
        summary: `General Items (₹${amt})`
      };
    }
    return {
      error: `${customerName} ke liye item samajh nahi aaya. Chini, aata, chai, dal ya tel ka naam aur quantity bolein.`
    };
  }

  const summary = parsedItems.map((i) => `${i.qty} ${i.unit} ${i.name}`).join(", ");
  return {
    intent: "credit",
