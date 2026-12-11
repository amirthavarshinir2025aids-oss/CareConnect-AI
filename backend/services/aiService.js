
const Groq = require("groq-sdk");

async function getAIResponse(message) {
  if (!process.env.GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY is not configured");
  }

  const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
  });

  const completion = await groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content: `
          You are CareConnect AI, a hospital support assistant.

          Help users with:
          - Hospital services
          - Appointment information
          - Department information
          - Billing and administrative FAQs

          Important rules:
          - Do not diagnose diseases.
          - Do not prescribe medicines.
          - Do not replace a qualified doctor.
          - For medical emergencies, advise users to contact
            emergency services or visit the nearest hospital.
          - Be polite, clear, and beginner-friendly.
        `,
      },
      {
        role: "user",
        content: message,
      },
    ],
    model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
  });

  return completion.choices[0].message.content;
}

module.exports = { getAIResponse };
