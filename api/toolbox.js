export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { context } = req.body;

  // API key provided by user for SIH prototype
  const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'AQ.Ab8RN6IP5xrVISSNYNuKSYOaseEN3u2TL0a_5Z5D35Uv-UXysA';

  if (!GEMINI_API_KEY) {
    return res.status(500).json({ error: 'API key not configured on server.' });
  }

  const prompt = `
    You are an expert Health, Safety, and Environment (HSE) manager for Oil India Limited (OIL).
    Your task is to write a highly engaging, authoritative, and practical 2-minute morning "Toolbox Talk" (Safety Speech) for a shift supervisor to read to their crew.
    
    Context of recent high-risk incidents:
    ${context || 'Recent high SIF precursors involving working at heights, confined space entry, and bypassed safety controls.'}

    Instructions:
    1. Start with a strong, attention-grabbing opening.
    2. Mention the specific risks based on the context above.
    3. Explicitly reference the relevant IOGP Life-Saving Rules.
    4. Provide clear, actionable takeaways for the crew.
    5. End with a strong commitment to safety (e.g., "Stop Work Authority").
    6. Return the response as pure JSON with the following structure:
    {
      "title": "String (A catchy title for the talk)",
      "speech": "String (The full speech formatted with paragraphs and bullet points if necessary. Use markdown formatting like **bold** for emphasis.)",
      "duration": "String (e.g., '2 mins')"
    }
  `;

  try {
    const geminiResponse = await fetch(
      \`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=\${GEMINI_API_KEY}\`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      }
    );

    const data = await geminiResponse.json();

    if (!geminiResponse.ok) {
      console.warn('Gemini API failed (likely rate limit). Falling back to mock toolbox talk.', data?.error?.message);
      
      const fallbackResult = {
        title: "Critical Focus: Stop Work Authority & Life-Saving Rules",
        speech: "Good morning team. We are gathered today because we've seen a sharp rise in High-Risk incidents recently, particularly regarding **Life-Saving Rules** being bypassed to save time.\n\nI want to remind everyone here: **No job is so important that we cannot take the time to do it safely.** If you see someone operating a crane near power lines without a spotter, or climbing scaffolding without a harness—you have the **Stop Work Authority**. Use it.\n\nToday's priorities:\n1. **Verify your permits** before touching any equipment.\n2. **Identify your escape routes** before entering confined spaces.\n3. **Look out for your crewmates**.\n\nLet's get the job done right, and let's all go home safe tonight. Thank you.",
        duration: "2 mins"
      };
      
      return res.status(200).json(fallbackResult);
    }

    let aiText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!aiText) {
      return res.status(500).json({ error: 'Empty response from Gemini' });
    }

    aiText = aiText.replace(/\`\`\`json/g, '').replace(/\`\`\`/g, '').trim();
    const result = JSON.parse(aiText);

    return res.status(200).json(result);
  } catch (error) {
    console.error('Toolbox error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
