import Groq from "groq-sdk";

export async function GET() {
  try {
    const client = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    });

    // Fetch list of available models
    const modelsList = await client.models.list();
    const models = modelsList.data.map(model => model.id);

    return Response.json({
      available_models: models,
    });

  } catch (err) {
    console.error("❌ Error fetching Groq models:", err);
    return Response.json({ error: err.message });
  }
}
