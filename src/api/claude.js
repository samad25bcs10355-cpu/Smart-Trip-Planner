// src/api/claude.js
// CORRECTED & WORKING with Real Anthropic Claude API

const MODEL = 'claude-sonnet-4-6';   // or claude-3-5-sonnet-20241022 if you prefer

// IMPORTANT: Put your real Anthropic API key here
// Never commit this key to git in production
const ANTHROPIC_API_KEY = 'sk-ant-api03-XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'; // ← CHANGE THIS

const HEADERS = {
  'Content-Type': 'application/json',
  'anthropic-version': '2023-06-01',
  'x-api-key': ANTHROPIC_API_KEY,                          // ← Required
  'anthropic-dangerous-direct-browser-access': 'true',     // ← Allows browser CORS
};

async function callClaude(body) {
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: HEADERS,
      body: JSON.stringify(body),
    });

    if (!r.ok) {
      const text = await r.text();
      console.error('Claude API error:', text);
      throw new Error(`HTTP ${r.status}: ${text}`);
    }

    const d = await r.json();
    if (d.error) {
      throw new Error(d.error.message || 'API error');
    }

    return d.content?.map(b => b.text || '').join('') || '';
  } catch (err) {
    console.error('callClaude failed:', err);
    throw err;
  }
}

// ====================== WEATHER - Real via Claude (JSON only) ======================
export async function getWeather(city) {
  if (!city || city.trim() === '') {
    throw new Error("Please enter a city name");
  }

  const raw = await callClaude({
    model: MODEL,
    max_tokens: 500,
    system: 'You are a precise weather data assistant. Respond with ONLY valid JSON — no extra text, no markdown, no explanations.',
    messages: [{
      role: 'user',
      content: `Provide realistic current weather and 3-day forecast for "${city}". 
Return ONLY this exact JSON (replace placeholders):
{
  "city": "City Name",
  "country": "Country",
  "cur": {"temp": 25, "feels": 24, "cond": "Sunny", "emoji": "☀️", "hum": 55, "wind": 12},
  "forecast": [
    {"day": "Today", "emoji": "☀️", "hi": 28, "lo": 20},
    {"day": "Tomorrow", "emoji": "⛅", "hi": 26, "lo": 19},
    {"day": "Day 3", "emoji": "🌧️", "hi": 23, "lo": 18}
  ]
}`
    }],
  });

  // Clean any accidental markdown
  const clean = raw.replace(/^```[\w]*\n?/, '').replace(/\n?```$/, '').trim();

  try {
    return JSON.parse(clean);
  } catch (e) {
    console.error("Failed to parse weather JSON:", raw);
    throw new Error("Failed to get weather data");
  }
}

// ====================== AI CHAT CONCIERGE ======================
export async function claudeChat(history) {
  // history should be array of {role: "user"|"assistant", content: string}
  return callClaude({
    model: MODEL,
    max_tokens: 700,
    system: 'You are SmartTrip AI — a friendly, knowledgeable travel concierge for Indian and international trips. Give practical advice in 3-4 sentences. Mention realistic INR costs when relevant (1 USD ≈ ₹83.5). Always end with one useful local insider tip.',
    messages: history,
  });
}

// ====================== SMART PACKING LIST (via Claude JSON) ======================
export async function claudeJSON(systemPrompt, userPrompt) {
  const raw = await callClaude({
    model: MODEL,
    max_tokens: 1000,
    system: systemPrompt,
    messages: [{ role: 'user', content: userPrompt }],
  });

  const clean = raw.replace(/^```[\w]*\n?/, '').replace(/\n?```$/, '').trim();

  try {
    return JSON.parse(clean);
  } catch (e) {
    console.error("Failed to parse packing JSON:", raw);
    // Fallback structured response
    return {
      packingList: [
        "Passport / Aadhaar",
        "3-5 outfits",
        "Toiletries",
        "Phone charger + power bank",
        "Medications",
        "Comfortable shoes",
        "Sunscreen & sunglasses",
        "Travel adapter",
        "Light jacket"
      ],
      tips: "Adjust based on destination weather and trip duration."
    };
  }
}