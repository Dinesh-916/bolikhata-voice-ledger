# bolikhata-voice-ledger

# BoliKhata — Voice-First Udhaar & Billing Assistant for India

🔴 **Live Demo:** [https://vercel.app](https://vercel.app)


# BoliKhata — Voice-First Udhaar & Billing Assistant for India

BoliKhata is a voice-first digital ledger built for neighborhood *kirana* store owners and local vendors across Tier 1, Tier 2, and Tier 3 towns in India. Instead of typing in English or navigating complex accounting menus during rush hours, shopkeepers speak naturally in Hindi, Hinglish, or Indian English to record customer credit (*udhaar*), log cash payments, hear spoken confirmations, and send WhatsApp payment reminders.

## Quick Start (One Command via Docker)

No API keys, cloud credentials, or environment variables are required.

```bash
docker compose up --build
```

Once the container starts, open **http://localhost:8080** in Google Chrome or Microsoft Edge.

## Key Features
- **Hinglish & Hindi Voice Recognition:** Uses browser-native Web Speech API (`hi-IN` and `en-IN`) to capture shop-floor speech with zero external API keys.
- **Custom Indian Grocery NLP Parser:** Translates spoken Hinglish quantities (`paav`, `aadha`, `ek`, `do`, `paanch`) and common *kirana* items (`chini`, `chai patti`, `aata`, `chawal`, `dal`, `tel`, `doodh`, `namak`) into itemized bills.
- **Spoken Readback & Hands-Free Confirmation:** Reads the total amount aloud via Text-to-Speech and supports voice confirmation (`"Haan confirm"`) or undo (`"Ruko galat hai"`).
- **Noisy Counter Fallback:** Includes editable transcript input and one-tap sample voice buttons so evaluators can test the full workflow even on a machine without a microphone.
- **One-Tap WhatsApp Payment Reminders:** Generates ready-to-send customer balance reminders with a pre-filled `wa.me` link.

## Sample Voice Commands to Try
- *"Ramesh ke khate mein do kilo chini aur ek packet chai add karo"*
- *"Priya ke naam paanch kilo aata aur do liter tel likh do"*
- *"Ramesh ne 200 rupaye jama kiye"*
- *"Suresh ke khate mein aadha kilo dal add karo"*

## Project Structure
- `docker-compose.yml` — One-command Docker service configuration
- `Dockerfile` — Lightweight Nginx Alpine container setup
- `index.html` — Voice-first mobile and desktop interface
- `styles.css` — High-contrast responsive styling
- `app.js` — Hinglish NLP parser, Web Speech API engine, and ledger persistence
- `README.md` — Project overview and setup instructions
