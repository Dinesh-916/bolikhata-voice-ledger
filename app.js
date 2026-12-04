/**
 * BoliKhata — Multilingual Voice-First Udhaar & Billing Engine for Indian Kirana Stores
 * Zero external API keys required & bracket-safe copy-paste architecture.
 */

function getProp(obj, key) {
  if (!obj || key === undefined || key === null) return undefined;
  const desc = Object.getOwnPropertyDescriptor(obj, String(key));
  return desc ? desc.value : undefined;
}

const GROCERY_CATALOG = [
  { keys: ["chini", "cheeni", "sugar", "shakkar", "चीनी", "ಸಕ್ಕರೆ", "sakkare", "పంచదార", "panchadara", "சர்க்கரை", "साखर", "চিনি", "ખાંડ", "പഞ്ചസാര", "ਖੰਡ"], name: "Chini (Sugar)", unit: "kg", price: 46 },
  { keys: ["chai", "patti", "tea", "चाय", "छाया", "ಚಹಾ", "chaha", "టీ", "தேநீர்", "चहा", "চা", "ચા", "ചായ", "ਚਾਹ"], name: "Chai Patti (Tea)", unit: "packet", price: 65 },
  { keys: ["aata", "atta", "flour", "gehu", "आटा", "ಗೋಧಿ", "గోధుమ", "கோதுமை", "कणीक", "আটা", "લોટ", "ഗോതമ്പ്", "ਆਟਾ"], name: "Aata (Wheat Flour)", unit: "kg", price: 42 },
  { keys: ["chawal", "rice", "चावल", "ಅಕ್ಕಿ", "akki", "బియ్యం", "biyyam", "அரிசி", "तांदूळ", "চাল", "ચોખા", "അരി", "ਚੌਲ"], name: "Chawal (Rice)", unit: "kg", price: 58 },
  { keys: ["dal", "daal", "toor", "arhar", "दाल", "ಬೇಳೆ", "bele", "పప్పు", "pappu", "பருப்பு", "डाळ", "ডাল", "દાળ", "പരിപ്പ്", "ਦਾਲ"], name: "Toor Dal", unit: "kg", price: 145 },
  { keys: ["tel", "oil", "refined", "sarson", "तेल", "ಎಣ್ಣೆ", "enne", "నూనె", "noone", "எண்ணெய்", "तेल", "তেল", "તેલ", "എണ്ണ", "ਤੇਲ"], name: "Cooking Oil", unit: "liter", price: 135 },
  { keys: ["doodh", "milk", "दूध", "ಹಾಲು", "haalu", "పాలు", "paalu", "பால்", "दूध", "দুধ", "દૂધ", "പാൽ", "ਦੁੱਧ"], name: "Doodh (Milk)", unit: "liter", price: 64 },
  { keys: ["namak", "salt", "नमक", "ಉಪ್ಪು", "uppu", "ఉప్పు", "உப்பு", "मीठ", "লবণ", "મીઠું", "ഉപ്പ്", "ਲੂਣ"], name: "Namak (Salt)", unit: "packet", price: 28 },
  { keys: ["imli", "imali", "tamarind", "इमली", "ಹುಣಸೆ", "ಚಿಂತಪಂಡು", "புளி", "चिंच", "তেঁতুল", "આમલી", "പുളി", "ਇਮਲੀ"], name: "Imli (Tamarind)", unit: "kg", price: 140 },
  { keys: ["besan", "बेसन", "ಕಡಲೆಹಿಟ್ಟು", "శనగపిండి", "கடலை", "बेसन", "বেসন", "ચણાનો", "കടലമാവ്", "ਵੇਸਣ"], name: "Besan (Gram Flour)", unit: "kg", price: 85 },
  { keys: ["sooji", "suji", "rava", "सूजी", "रवा", "ರವೆ", "రవ్వ", "ரவை"], name: "Sooji / Rava", unit: "kg", price: 52 },
  { keys: ["poha", "पोहा", "ಅವಲಕ್ಕಿ", "అటుకులు", "அவல்", "पोहे", "চিঁড়ে", "પૌઆ"], name: "Poha", unit: "kg", price: 48 },
  { keys: ["ghee", "घी", "ತುಪ್ಪ", "నెయ్యి", "நெய்", "तूप", "ঘি", "ઘી", "നെയ്യ്", "ਘਿਓ"], name: "Desi Ghee", unit: "liter", price: 580 },
  { keys: ["paneer", "पनीर", "ಪನೀರ್", "పనీర్", "பன்னீர்", "पनीर", "পনির", "પનીર"], name: "Paneer", unit: "kg", price: 360 },
  { keys: ["dahi", "curd", "दही", "ಮೊಸರು", "పెరుగు", "தயிர்", "दही", "দই", "દહીં", "തൈര്", "ਦਹੀਂ"], name: "Dahi (Curd)", unit: "packet", price: 35 },
  { keys: ["jeera", "cumin", "जीरा", "ಜೀರಿಗೆ", "జీలకర్ర", "சீரகம்", "जिरे", "জিরে", "જીરું", "ജീരകം", "ਜੀਰਾ"], name: "Jeera (Cumin)", unit: "packet", price: 60 },
  { keys: ["haldi", "turmeric", "हल्दी", "ಅರಿಶಿನ", "పసుపు", "மஞ்சள்", "हळद", "হলুদ", "હળદર"], name: "Haldi (Turmeric)", unit: "packet", price: 45 },
  { keys: ["mirchi", "chilli", "मिर्ची", "ಮೆಣಸಿನಕಾಯಿ", "మిరప", "மிளகாய்", "मिरची"], name: "Mirchi Powder", unit: "packet", price: 55 },
  { keys: ["aloo", "potato", "आलू", "ಆಲೂಗಡ್ಡೆ", "బంగాళదుంప", "உருளை", "बटाटा", "আলু", "બટાકા"], name: "Aloo (Potato)", unit: "kg", price: 30 },
  { keys: ["pyaz", "onion", "प्याज", "ಈರುಳ್ಳಿ", "ఉల్లిపాయ", "வெங்காயம்", "कांदा", "পেঁয়াজ", "ડુંગળી"], name: "Pyaz (Onion)", unit: "kg", price: 35 },
  { keys: ["tamatar", "tomato", "टमाटर", "ಟೊಮೆಟೊ", "టమోటా", "தக்காளி", "टोमॅटो"], name: "Tamatar (Tomato)", unit: "kg", price: 40 },
  { keys: ["biscuit", "biskut", "parle", "बिस्किट", "ಬಿಸ್ಕೆಟ್", "బిస్కెట్"], name: "Biscuit Pack", unit: "packet", price: 20 },
  { keys: ["sabun", "soap", "साबुन", "ಸಾಬೂನು", "సబ్బు", "சோப்பு", "साबण"], name: "Bath Soap", unit: "piece", price: 35 },
  { keys: ["surf", "detergent", "सर्फ", "ಡಿಟರ್ಜೆಂಟ್"], name: "Detergent Pack", unit: "packet", price: 75 },
  { keys: ["maggi", "noodles", "मैगी", "ಮ್ಯಾಗಿ"], name: "Instant Noodles", unit: "packet", price: 14 },
  { keys: ["anda", "ande", "egg", "eggs", "अंडा", "अंडे", "ಮೊಟ್ಟೆ", "గుడ్డు", "முட்டை"], name: "Eggs", unit: "piece", price: 7 }
];

const NUMBER_WORDS = {
  "paav": 0.25, "pav": 0.25, "quarter": 0.25, "पाव": 0.25,
  "aadha": 0.5, "adha": 0.5, "half": 0.5, "आधा": 0.5, "ardha": 0.5, "ಅರ್ಧ": 0.5, "ara": 0.5, "అర": 0.5, "அரை": 0.5,
  "ek": 1, "one": 1, "एक": 1, "ondu": 1, "ಒಂದು": 1, "okati": 1, "ఒకటి": 1, "ondru": 1, "ஒன்று": 1, "এক": 1, "એક": 1, "ഒന്ന്": 1, "ਇੱਕ": 1,
  "dedh": 1.5, "डेढ़": 1.5,
  "do": 2, "two": 2, "दो": 2, "eradu": 2, "ಎರಡು": 2, "rendu": 2, "రెండు": 2, "irandu": 2, "இரண்டு": 2, "দুই": 2, "બે": 2, "രണ്ട്": 2, "ਦੋ": 2,
  "dhai": 2.5, "ढाई": 2.5,
  "teen": 3, "three": 3, "तीन": 3, "mooru": 3, "ಮೂರು": 3, "moodu": 3, "మూడు": 3, "moondru": 3, "மூன்று": 3, "তিন": 3, "ત્રણ": 3,
  "char": 4, "chaar": 4, "four": 4, "चार": 4, "naalku": 4, "ನಾಲ್ಕು": 4, "naalugu": 4, "నాలుగు": 4,
  "paanch": 5, "panch": 5, "five": 5, "पांच": 5, "पाँच": 5, "aidu": 5, "ಐದು": 5, "ఐదు": 5, "aindhu": 5, "ஐந்து": 5,
  "chhe": 6, "six": 6, "छह": 6,
  "saat": 7, "seven": 7, "सात": 7,
  "aath": 8, "eight": 8, "आठ": 8,
  "nau": 9, "nine": 9, "नौ": 9,
  "das": 10, "ten": 10, "दस": 10, "hattu": 10, "ಹತ್ತು": 10, "padi": 10, "పది": 10
};

const HINDI_NAME_MAP = {
  "रमेश": "Ramesh",
  "प्रिया": "Priya",
  "सुरेश": "Suresh",
  "विक्रम": "Vikram",
  "किरण": "Kiran",
  "दीपक": "Deepak",
  "अंजलि": "Anjali"
};

const GREETING_SUGGESTIONS = {
  "Kannada": [
    { phrase: "Namaskara! Nimge enu beku?", meaning: "Hello! What do you need?" },
    { phrase: "Khatege serisiddene, dhanyavadagalu!", meaning: "Added to your account, thank you!" }
  ],
  "Telugu": [
    { phrase: "Namaskaram! Meeku emi kavali?", meaning: "Hello! What would you like?" },
    { phrase: "Mee khata lo rasanu, dhanyavadalu!", meaning: "Added to your ledger, thank you!" }
  ],
  "Tamil": [
    { phrase: "Vanakkam! Ungalukku enna venum?", meaning: "Hello! What do you need?" },
    { phrase: "Kanakku-la serthutten, nandri!", meaning: "Added to your account, thank you!" }
  ],
  "Marathi": [
    { phrase: "Namaskar! Tumhala kay pahije?", meaning: "Hello! What do you need?" },
    { phrase: "Khatyat lihile aahe, dhanyavad!", meaning: "Written in your ledger, thank you!" }
  ],
  "Bengali": [
    { phrase: "Nomoshkar! Apnar ki lagbe?", meaning: "Hello! What do you need?" },
    { phrase: "Khata-te likhe niyechi, dhonnobad!", meaning: "Noted in the ledger, thank you!" }
  ],
  "Gujarati": [
    { phrase: "Kem cho! Tamare shu joie che?", meaning: "Hello! What do you need?" },
    { phrase: "Khatama lakhi lidhu che, aabhar!", meaning: "Added to your account, thank you!" }
  ],
  "Malayalam": [
    { phrase: "Namaskaram! Enthaanu vendathu?", meaning: "Hello! What do you need?" },
    { phrase: "Kanakku-il cherthittundu, nandi!", meaning: "Added to your account, thank you!" }
  ],
  "Punjabi": [
    { phrase: "Sat Sri Akal! Tuhanu ki chahida hai?", meaning: "Hello! What do you need?" },
    { phrase: "Khate vich likh ditta hai, dhanvaad!", meaning: "Added to your ledger, thank you!" }
  ],
  "Hindi": [
    { phrase: "Namaste ji! Aapko kya chahiye?", meaning: "Hello! What do you need?" },
    { phrase: "Khate mein likh diya hai, dhanyavaad!", meaning: "Added to your account, thank you!" }
  ],
  "Hinglish": [
    { phrase: "Namaste ji! Bataiye kya lena hai?", meaning: "Hello! Tell me what you need?" },
    { phrase: "Entry save ho gayi hai, thank you!", meaning: "Entry saved, thank you!" }
  ],
  "Indian English": [
    { phrase: "Hello! How can I help you today?", meaning: "Warm welcome greeting" },
    { phrase: "Your ledger is updated, thank you!", meaning: "Polite closing confirmation" }
  ]
};

const SAMPLE_COMMANDS = [
  "Ramesh ke khate mein do kilo chini aur ek packet chai add karo",
  "Priya ke naam paanch kilo aata aur do liter tel likh do",
  "Ramesh ne 200 rupaye jama kiye",
  "Suresh ke khate mein aadha kilo dal add karo"
];

const INITIAL_CUSTOMERS = {
  "Ramesh": { name: "Ramesh", balance: 320, lastItems: "2kg Aata, 1L Oil", updatedAt: "Today, 9:15 AM" },
  "Priya": { name: "Priya", balance: 185, lastItems: "1kg Toor Dal, 1 Salt", updatedAt: "Yesterday" },
  "Suresh": { name: "Suresh", balance: 640, lastItems: "5kg Rice, 2kg Chini", updatedAt: "2 days ago" }
};

const INITIAL_HISTORY = [
  { text: "Ramesh: +₹140 (2kg Aata, 1 Salt)", time: "09:15 AM", type: "credit" },
  { text: "Suresh: Paid ₹300 cash", time: "Yesterday", type: "payment" }
];

let customers = JSON.parse(localStorage.getItem("bolikhata_customers")) || structuredClone(INITIAL_CUSTOMERS);
let history = JSON.parse(localStorage.getItem("bolikhata_history")) || structuredClone(INITIAL_HISTORY);
let pendingEntry = null;
let ttsEnabled = true;
let isListening = false;
let recognition = null;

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
function initSpeechRecognition() {
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (!SpeechRecognition) {
setReply("Browser voice input unavailable here. Use the sample voice buttons or type below!", true);
return;
}
recognition = new SpeechRecognition();
recognition.continuous = false;
recognition.interimResults = true;
recognition.lang = langSelect ? langSelect.value : "hi-IN";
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
const resultItem = event.results.item(i);
if (resultItem && resultItem.item(0)) {
transcript += resultItem.item(0).transcript;
}
}
transcriptInput.value = transcript;
};
recognition.onerror = (event) => {
stopListeningUI();
setReply(Audio unclear (${event.error}). Please speak again or tap a sample command below., true);
};
recognition.onend = () => {
stopListeningUI();
const spokenText = transcriptInput.value.trim();
if (spokenText && spokenText !== "undefined") {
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
window.speakReply = function (text) {
if (!ttsEnabled || !("speechSynthesis" in window)) return;
window.speechSynthesis.cancel();
const utterance = new SpeechSynthesisUtterance(text);
utterance.lang = langSelect ? langSelect.value : "hi-IN";
utterance.rate = 1.02;
window.speechSynthesis.speak(utterance);
};
function setReply(text, isWarning = false) {
assistantReply.textContent = text;
assistantReply.className = isWarning ? "assistant-reply warning" : "assistant-reply";
window.speakReply(text);
}
function detectSpokenLanguage(text) {
if (/[\u0C80-\u0CFF]/.test(text)) return "Kannada";
if (/[\u0C00-\u0C7F]/.test(text)) return "Telugu";
if (/[\u0B80-\u0BFF]/.test(text)) return "Tamil";
if (/[\u0980-\u09FF]/.test(text)) return "Bengali";
if (/[\u0A80-\u0AFF]/.test(text)) return "Gujarati";
if (/[\u0D00-\u0D7F]/.test(text)) return "Malayalam";
if (/[\u0A00-\u0A7F]/.test(text)) return "Punjabi";
if (/[\u0900-\u097F]/.test(text)) {
if (/\b(आहे|कसे|किती|साखर|तेल|द्या)\b/.test(text)) return "Marathi";
return "Hindi";
}
if (/\b(kilo|chini|khate|rupaye|jama|aadha|ek|do|hai|paanch|liter)\b/i.test(text)) {
return "Hinglish";
}
return "Indian English";
}
function updateLanguageCoach(text) {
const langBox = document.getElementById("langCoachBox");
const langBadge = document.getElementById("detectedLangBadge");
const listEl = document.getElementById("greetingSuggestionsList");
if (!langBox || !langBadge || !listEl) return;
const detected = detectSpokenLanguage(text);
const suggestions = getProp(GREETING_SUGGESTIONS, detected) || getProp(GREETING_SUGGESTIONS, "Hinglish") || [];
langBadge.textContent = Detected Language: ${detected};
listEl.innerHTML = suggestions
.map(
(s) =>
<div style="margin-top:0.35rem; display:flex; justify-content:space-between; align-items:center; gap:0.5rem;"> <span>🗣️ <strong>"${s.phrase}"</strong> <em>(${s.meaning})</em></span> <button type="button" class="btn-outline small" onclick="speakReply('${s.phrase.replace(/'/g, "\\'")}')">🔊 Speak</button> </div>
)
.join("");
langBox.classList.remove("hidden");
}
function normalizeCustomerName(rawName) {
if (!rawName) return null;
const trimmed = rawName.trim();
const mapped = getProp(HINDI_NAME_MAP, trimmed);
if (mapped) return mapped;
if (/^[a-zA-Z]+$/.test(trimmed)) {
return trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();
}
return trimmed;
}
function parseVoiceCommand(rawText) {
const clean = rawText.trim();
const lower = clean.toLowerCase();
if (pendingEntry) {
if (/\b(haan|han|confirm|save|theek|ok|yes|हां|हाँ|ठीक)\b/.test(lower)) {
return { intent: "confirm_pending" };
}
if (/\b(ruko|galat|cancel|nahi|undo|no|रुको|गलत|नहीं)\b/.test(lower)) {
return { intent: "cancel_pending" };
}
}
let customerName = null;
const words = clean.split(/\s+/);
const firstToken = words.at(0) ? words.at(0).replace(/[।,.!?]/g, "") : "";
const ignoredStarters = ["add", "give", "ek", "do", "एक", "दो", "please", "bhai"];
if (firstToken && firstToken.length >= 2 && !ignoredStarters.includes(firstToken.toLowerCase())) {
customerName = normalizeCustomerName(firstToken);
}
if (!customerName) {
return { error: "Customer ka naam samajh nahi aaya. Kripya naam ke saath bolein, jaise: 'Ramesh ke khate mein 2 kilo chini'." };
}
const isPayment = /(jama|paid|diye|diya|payment|received|wapas|जमा|दिए|दिया|वापस)/.test(lower);
if (isPayment) {
const amountMatch = lower.match(/(\d+(?:.\d+)?)/);
const amount = amountMatch && amountMatch.at(1) ? parseFloat(amountMatch.at(1)) : 0;
if (!amount || amount <= 0) {
return { error: ${customerName} ne kitne rupaye jama kiye? Kripya amount bolein. };
}
return {
intent: "payment",
customer: customerName,
amount,
summary: Cash Payment Received: ₹${amount}
};
}
const tokens = lower.replace(/[।,.-]/g, " ").split(/\s+/);
const parsedItems = [];
let totalAmount = 0;
GROCERY_CATALOG.forEach((product) => {
for (const key of product.keys) {
const idx = tokens.indexOf(key);
if (idx !== -1) {
let qty = 1;
for (let offset = 1; offset <= 2; offset++) {
const prev = tokens.at(idx - offset);
if (!prev) continue;
if (!isNaN(parseFloat(prev))) {
qty = parseFloat(prev);
break;
}
const wordVal = getProp(NUMBER_WORDS, prev);
if (wordVal !== undefined) {
qty = wordVal;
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
if (parsedItems.length === 0) {
const directRupees = lower.match(/(\d+)\s*(?:rupaye|rupees|rs|रुपये|रुपए)/);
if (directRupees && directRupees.at(1)) {
const amt = parseInt(directRupees.at(1), 10);
return {
intent: "credit",
customer: customerName,
items: [{ name: "General Kirana Items", qty: 1, unit: "bill", lineTotal: amt }],
amount: amt,
summary: General Items (₹${amt})
};
}
return {
error: ${customerName} ke liye item samajh nahi aaya. Chini, aata, chai, dal, imali ya tel ka naam aur quantity bolein.
};
}
const summary = parsedItems.map((i) => ${i.qty} ${i.unit} ${i.name}).join(", ");
return {
intent: "credit",
customer: customerName,
items: parsedItems,
amount: totalAmount,
summary
};
}
function handleSpokenInput(text) {
updateLanguageCoach(text);
statusBadge.textContent = "Processing";
statusBadge.className = "badge processing";
const result = parseVoiceCommand(text);
statusBadge.textContent = "Ready to Listen";
statusBadge.className = "badge idle";
if (result.intent === "confirm_pending") {
commitPendingEntry();
return;
}
if (result.intent === "cancel_pending") {
cancelPendingEntry();
return;
}
if (result.error) {
setReply(result.error, true);
return;
}
pendingEntry = result;
showConfirmCard(result);
if (result.intent === "credit") {
setReply(
${result.customer} ke khate mein ${result.summary}, total ${result.amount} rupaye jod diye gaye hain. Confirm karein?
);
} else {
setReply(
${result.customer} ke khate se ${result.amount} rupaye payment minus karein? Confirm karein?
);
}
}
function showConfirmCard(entry) {
confirmCard.classList.remove("hidden");
confirmTitle.textContent = Customer: ${entry.customer};
if (entry.intent === "credit") {
confirmType.textContent = +₹${entry.amount} UDHAAR;
confirmType.className = "pill credit";
confirmDetails.innerHTML = entry.items
.map((item) => <div>• <strong>${item.name}</strong> — ${item.qty} ${item.unit} = <strong>₹${item.lineTotal}</strong></div>)
.join("");
} else {
confirmType.textContent = -₹${entry.amount} PAYMENT;
confirmType.className = "pill payment";
confirmDetails.innerHTML = <div>• Cash / UPI Payment Received: <strong>₹${entry.amount}</strong></div>;
}
}
function commitPendingEntry() {
if (!pendingEntry) return;
const { customer, intent, amount, summary } = pendingEntry;
let custRecord = getProp(customers, customer);
if (!custRecord) {
custRecord = {
name: customer,
balance: 0,
lastItems: "New Account",
updatedAt: "Just now"
};
Object.defineProperty(customers, customer, {
value: custRecord,
writable: true,
enumerable: true,
configurable: true
});
}
if (intent === "credit") {
custRecord.balance += amount;
custRecord.lastItems = summary;
} else {
custRecord.balance = Math.max(0, custRecord.balance - amount);
custRecord.lastItems = Paid ₹${amount};
}
custRecord.updatedAt = "Just now";
const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
const historyLabel =
intent === "credit"
? ${customer}: +₹${amount} (${summary})
: ${customer}: Paid ₹${amount};
history.unshift({ text: historyLabel, time: timeStr, type: intent });
saveState();
renderAll();
confirmCard.classList.add("hidden");
transcriptInput.value = "";
setReply(Done! ${customer} ka naya balance ₹${custRecord.balance} save ho gaya hai.);
pendingEntry = null;
}
function cancelPendingEntry() {
pendingEntry = null;
confirmCard.classList.add("hidden");
transcriptInput.value = "";
setReply("Entry cancel kar di gayi hai. Naya command bolein.", true);
}
function renderAll() {
const customerArray = Object.values(customers);
let totalUdhaar = 0;
ledgerList.innerHTML = "";
customerArray.forEach((cust) => {
totalUdhaar += cust.balance;
const item = document.createElement("div");
item.className = "ledger-item";
item.innerHTML = `

${cust.name}
\({cust.lastItems} • <em>\){cust.updatedAt}
<span class="balance ${cust.balance === 0 ? "clear" : ""}">₹${cust.balance}

WhatsApp
`;
ledgerList.appendChild(item);
});
  txHistory.innerHTML = history
.slice(0, 8)
.map((h) => <li><span>${h.text}</span><strong>${h.time}</strong></li>)
.join("");
totalUdhaarStat.textContent = ₹${totalUdhaar};
customerCountStat.textContent = customerArray.length;
txCountStat.textContent = history.length;
}
function saveState() {
localStorage.setItem("bolikhata_customers", JSON.stringify(customers));
localStorage.setItem("bolikhata_history", JSON.stringify(history));
}
window.openWhatsAppModal = function (customerName) {
const cust = getProp(customers, customerName);
if (!cust) return;
const msg =
Namaste ${cust.name} ji,\n +
Aapka total pending kirana udhaar balance ₹${cust.balance} hai.\n +
Last entry: ${cust.lastItems}.\n +
Kripya UPI ya cash se jald payment karein. Dhanyavaad!\n +
— Sent via BoliKhata Voice Ledger;
waMessageText.value = msg;
openWaLink.href = https://wa.me{encodeURIComponent(msg)};
waModal.classList.remove("hidden");
};
micBtn.addEventListener("click", async () => {
if (!recognition) {
initSpeechRecognition();
}
if (!recognition) return;
if (isListening) {
recognition.stop();
return;
}
try {
if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
stream.getTracks().forEach((track) => track.stop());
}
transcriptInput.value = "";
recognition.lang = langSelect ? langSelect.value : "hi-IN";
recognition.start();
} catch (err) {
setReply("Microphone permission denied. Please allow mic access in Chrome or use the sample buttons below.", true);
}
});
if (langSelect) {
langSelect.addEventListener("change", () => {
if (recognition) recognition.lang = langSelect.value;
});
}
toggleTtsBtn.addEventListener("click", () => {
ttsEnabled = !ttsEnabled;
toggleTtsBtn.textContent = ttsEnabled ? "🔊 Voice Reply: ON" : "🔇 Voice Reply: OFF";
});
parseBtn.addEventListener("click", () => {
const text = transcriptInput.value.trim();
if (text && text !== "undefined") handleSpokenInput(text);
});
transcriptInput.addEventListener("keydown", (e) => {
if (e.key === "Enter") {
const text = transcriptInput.value.trim();
if (text && text !== "undefined") handleSpokenInput(text);
}
});
confirmYesBtn.addEventListener("click", commitPendingEntry);
confirmNoBtn.addEventListener("click", cancelPendingEntry);
document.querySelectorAll(".chip").forEach((chip, index) => {
chip.addEventListener("click", () => {
const attrCmd = chip.getAttribute("data-cmd");
const cmd = attrCmd && attrCmd !== "undefined" ? attrCmd : SAMPLE_COMMANDS.at(index) || "";
transcriptInput.value = cmd;
handleSpokenInput(cmd);
});
});
resetDemoBtn.addEventListener("click", () => {
customers = structuredClone(INITIAL_CUSTOMERS);
history = structuredClone(INITIAL_HISTORY);
pendingEntry = null;
confirmCard.classList.add("hidden");
const langBox = document.getElementById("langCoachBox");
if (langBox) langBox.classList.add("hidden");
saveState();
renderAll();
setReply("Demo data reset ho gaya hai.");
});
copyWaBtn.addEventListener("click", () => {
navigator.clipboard.writeText(waMessageText.value);
copyWaBtn.textContent = "Copied ✓";
setTimeout(() => (copyWaBtn.textContent = "Copy Message"), 1500);
});
closeModalBtn.addEventListener("click", () => {
waModal.classList.add("hidden");
});
initSpeechRecognition();
renderAll();
