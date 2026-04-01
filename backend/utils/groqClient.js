const Groq = require("groq-sdk");

console.log("🔥 GROQ CLIENT LOADED");

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function askGroq(prompt) {
  try {
    const response = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",   // ✅ CURRENT WORKING MODEL
      messages: [
        { role: "user", content: prompt }
      ],
    });

    return response.choices[0].message.content;

  } catch (error) {
    console.error("❌ ERROR:", error.response?.data || error.message);
    return "Error: " + (error.response?.data?.error?.message || error.message);
  }
}

module.exports = askGroq;