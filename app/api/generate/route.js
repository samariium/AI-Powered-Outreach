import Groq from "groq-sdk";

export async function POST(req) {
  try {
    const { company } = await req.json();

    const client = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    });

    const prompt = `
    You MUST respond ONLY with clean JSON. No backticks. No markdown.
    Research the company "${company}" and return EXACTLY this format:

    {
      "summary": "5-line description",
      "pains": ["pain1", "pain2", "pain3"],
      "email": "personalized cold email"
    }
    `;

    const completion = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",  // <— SAFE MODEL FOR YOUR ACCOUNT
      messages: [
        { role: "system", content: "You output ONLY plain JSON. No markdown. No backticks." },
        { role: "user", content: prompt }
      ],
      temperature: 0.2,
    });

    let raw = completion.choices[0].message.content;

    // Remove accidental backticks or formatting
    raw = raw.replace(/```/g, "").trim();

    // Validate JSON before sending
    const json = JSON.parse(raw);

    return Response.json(json);

  } catch (err) {
    console.error("❌ GROQ API ERROR:", err);
    return Response.json({ error: err.message });
  }
}
