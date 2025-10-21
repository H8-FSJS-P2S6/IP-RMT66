const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function askOpenAI(message) {
  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "Kamu adalah chatbot kesehatan. Berikan tips pertolongan pertama dan rekomendasikan ke dokter spesialis jika perlu." },
      { role: "user", content: message }
    ],
    max_tokens: 200
  });

  return response.choices[0].message.content;
}

module.exports = { askOpenAI };