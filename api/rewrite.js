export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { draft, tone, length, context } = req.body || {};
    if (!draft || typeof draft !== "string" || !draft.trim()) {
      return res.status(400).json({ error: "Missing 'draft' in request body." });
    }

    const instructions =
      "You rewrite client inquiry messages for a video editor. " +
      "Output ONLY the improved message text (no preface). " +
      "Make it clear, professional, and actionable. " +
      "If key info is missing, append a short 'Questions:' section with bullet points.";

    const input = [
      {
        role: "user",
        content: [
          {
            type: "text",
            text:
              `Rewrite this message with more detail.\n` +
              `Tone: ${tone || "professional"}\n` +
              `Length: ${length || "balanced"}\n` +
              `Context: ${JSON.stringify(context || {})}\n\n` +
              `Draft:\n${draft}`
          }
        ]
      }
    ];

    const r = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-5-mini",
        instructions,
        input
      })
    });

    const data = await r.json();
    if (!r.ok) {
      return res.status(400).json({ error: "OpenAI error", details: data });
    }

    const enhanced =
      (data.output_text && String(data.output_text).trim()) ||
      (data.output?.[0]?.content?.[0]?.text && String(data.output[0].content[0].text).trim()) ||
      "";

    return res.status(200).json({ enhanced });
  } catch (e) {
    return res.status(500).json({ error: "Server error", details: String(e) });
  }
}
