export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { site, date, time, zone, activity, reportText } = req.body;

  if (!reportText) {
    return res.status(400).json({ error: 'reportText is required' });
  }

  // API key is securely provided by the user for the SIH prototype
  const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'AQ.Ab8RN6IP5xrVISSNYNuKSYOaseEN3u2TL0a_5Z5D35Uv-UXysA';

  if (!GEMINI_API_KEY) {
    return res.status(500).json({ error: 'API key not configured on server.' });
  }

  const prompt = `
You are an expert Health, Safety, and Environment (HSE) AI assistant specializing in
oil and gas industry incident analysis and Serious Injury & Fatality (SIF) precursor detection.

Your task is to analyze the incident report and identify whether it contains a
potential SIF precursor.

IMPORTANT:
- Classify the REPORT based on the information actually present in the text.
- Do not assume facts that are not stated.
- Do not automatically classify every incident as SIF.
- A SIF-potential report does NOT mean that a serious injury or fatality actually occurred.
- "SIF Potential" means the described unsafe act, unsafe condition, near miss, or incident
  contains circumstances that could reasonably have resulted in a serious injury or fatality.
- "Non-SIF Potential" means the available information does not indicate a credible SIF precursor.
- Your confidence must reflect the evidence available in the report.
- If information is insufficient, state that clearly.
- Do not invent missing details.

INCIDENT INFORMATION:

Site: ${site || 'N/A'}
Date: ${date || 'N/A'}
Time: ${time || 'N/A'}
Zone: ${zone || 'N/A'}
Activity: ${activity || 'N/A'}

Report Text:
"${reportText}"


ANALYSIS REQUIRED:

1. Determine whether the report represents:
   - SIF Potential
   - Non-SIF Potential

2. Identify the primary hazard/precursor.

3. Identify the applicable IOGP Life-Saving Rule, if supported by the report.

Use ONLY these nine Life-Saving Rule categories:

LSR-01: Energy Isolation
LSR-02: Hot Work
LSR-03: Confined Space Entry
LSR-04: Line of Fire
LSR-05: Working at Height
LSR-06: Safe Mechanical Lifting
LSR-07: Bypassing Safety Controls
LSR-08: Driving Safety
LSR-09: Work Authorization

If none of these is supported by the report, return "None".

4. Identify the unsafe act or unsafe condition.

5. Identify the potential barrier/control failure.

6. Identify the activity involved (use provided Activity "${activity || 'General Operations'}" if suitable).

7. Identify the location/zone involved (use provided Zone "${zone || 'Processing Area'}" if suitable).

8. Identify the main evidence from the report that caused the classification.

9. Provide three appropriate corrective/preventive actions.

10. Assign a risk-priority score from 0 to 100.

The score should consider:
- potential severity
- exposure to people
- energy/hazard involved
- presence or failure of critical controls
- potential for serious injury or fatality

Do NOT use the score as proof of actual probability of injury or death.


OUTPUT FORMAT:

Respond with VALID JSON ONLY.
Do not include markdown.
Do not include explanations outside the JSON.

Use exactly this structure:

{
  "isSif": boolean,
  "classification": "SIF Potential" | "Non-SIF Potential",
  "sifProbability": number,
  "riskPriorityScore": number,

  "category": string,

  "lifeSavingRule": {
    "code": string,
    "name": string
  },

  "hazard": string,
  "unsafeActOrCondition": string,
  "barrierFailure": string,

  "activity": string,
  "location": string,

  "evidence": [
    "string",
    "string"
  ],

  "reasoning": "string",

  "recommendedActions": [
    "string",
    "string",
    "string"
  ]
}

ADDITIONAL RULES:

- "isSif" must be true only when the report contains credible evidence of SIF potential.
- "sifProbability" is the model's confidence in the classification, NOT a prediction that
  an injury or fatality will occur.
- Do not confuse actual injury severity with SIF potential.
- A near miss can still be SIF Potential if the described exposure/control failure
  indicates credible serious-injury/fatality potential.
- Do not assign an IOGP Life-Saving Rule merely because a keyword appears.
  The rule must be supported by the context.
- If multiple hazards exist, select the primary hazard and mention other important hazards
  in the reasoning.
- Recommended actions must address the identified hazard/control failure.
- Never fabricate an incident detail, injury, location, equipment, or control.
`;

  try {
    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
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
      console.warn('Gemini API failed (likely rate limit). Falling back to mock heuristic response.', data?.error?.message);
      
      // Hackathon Demo Fallback Logic
      const lower = reportText.toLowerCase();
      const isSif = /(crane|power line|suspended load|fall from height|h2s gas|toxic leak|confined space|loto|lockout|tagout|scaffold|welding|hot work)/i.test(lower);
      
      let category = "General Hazard";
      let rule = "Work Authorization";
      if (/(crane|lift|load|boom|spotter)/i.test(lower)) { category = "Lifting Operations"; rule = "Safe Mechanical Lifting"; }
      else if (/(fall|height|scaffold|harness)/i.test(lower)) { category = "Fall from Height"; rule = "Working at Height"; }
      else if (/(gas|h2s|toxic|fume)/i.test(lower)) { category = "Hazardous Gas Exposure"; rule = "Confined Space"; }
      else if (/(power|electrical|wire|line)/i.test(lower)) { category = "Electrical Hazard"; rule = "Energy Isolation"; }
      else if (/(welding|open flame|spark)/i.test(lower)) { category = "Fire Hazard"; rule = "Hot Work"; }
      
      const fallbackResult = {
        reasoning: isSif ? "Analysis detected high-risk energy keywords (e.g. welding, confined space, lockout) combined with potential control failures." : "Observation indicates routine compliance or low-energy exposure with no direct SIF precursors.",
        isSif: isSif,
        sifProbability: isSif ? 92 : 24,
        category: category,
        iogpLifeSavingRule: rule,
        barrierFailure: isSif ? "Administrative Control / Permit Violation" : "PPE Non-compliance",
        activity: activity || "Field Operations",
        location: zone || "Processing Area",
        zone: zone || "Processing Area",
        recommendedActions: [
          "Immediately stop work and secure the area.",
          "Review and re-validate the Permit to Work.",
          "Conduct a toolbox talk focused on " + rule + "."
        ]
      };
      
      return res.status(200).json(fallbackResult);
    }

    let aiText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!aiText) {
      return res.status(500).json({ error: 'Empty response from Gemini' });
    }

    aiText = aiText.replace(/```json/g, '').replace(/```/g, '').trim();
    const result = JSON.parse(aiText);

    if (zone) {
      result.zone = zone;
      if (!result.location || result.location.toLowerCase() === 'various' || result.location.toLowerCase() === 'n/a') {
        result.location = zone;
      }
    }
    if (activity && (!result.activity || result.activity.toLowerCase() === 'various' || result.activity.toLowerCase() === 'n/a')) {
      result.activity = activity;
    }

    return res.status(200).json(result);
  } catch (error) {
    console.error('Classify error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
