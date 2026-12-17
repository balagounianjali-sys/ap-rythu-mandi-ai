# 🌾 AP Rythu Mandi AI

A bilingual (**Telugu & English**), voice-first agricultural market yard price and net-profit assistant built for farmers across Andhra Pradesh.

## 🚀 Live Demo
👉 **[Click here to try AP Rythu Mandi AI](https://shiny-blini-29941e.netlify.app)**

## ✨ Key Features
- **Bilingual Support (తెలుగు & English):** Instant one-tap switching between Telugu and English.
- **Hands-Free Voice Search & Audio Readout:** Uses the Web Speech API (`te-IN` & `en-IN`) so farmers can speak queries and listen to live prices and selling advice aloud.
- **Smart Net-Profit & Transport Advisor:** Extracts mandi and crop names from natural questions (e.g., *"Can I sell Kurnool onion?"*), compares rates across AP mandis, and calculates actual take-home income after deducting quintal-based transport costs.
- **Secure Live Government Data + Offline Resilience:** Fetches live Agmarknet (`data.gov.in`) market prices via Netlify Serverless Functions to keep API keys protected, with automatic offline backup support.

## 🛠️ Tech Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Voice AI:** Web Speech API (`SpeechRecognition` & `SpeechSynthesis`)
- **Backend & Security:** Netlify Serverless Functions & Environment Variables
- **Data Source:** Open Government Data (`data.gov.in` – Agmarknet API)
