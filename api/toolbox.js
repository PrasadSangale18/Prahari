export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { context, site, topic, language } = req.body || {};

  // API key provided by user for SIH prototype
  const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'AQ.Ab8RN6IP5xrVISSNYNuKSYOaseEN3u2TL0a_5Z5D35Uv-UXysA';

  const selectedSite = site || 'Duliajan Central Processing Facility';
  const selectedTopic = topic || 'Focus on Fall Hazards & LOTO';
  const selectedLang = language || 'en';

  const prompt = `
You are an expert Health, Safety, and Environment (HSE) manager for Oil India Limited (OIL).
Your task is to write a highly engaging, authoritative, and practical 2-3 minute morning "Toolbox Talk" (Safety Speech) for a shift supervisor to read to their crew at ${selectedSite}.

Topic: ${selectedTopic}
Language requested: ${selectedLang === 'hi' ? 'Hindi (हिन्दी)' : selectedLang === 'as' ? 'Assamese (অসমীয়া)' : 'English'}
Context of recent SIF precursors:
${context || 'Recent high SIF precursors involving working at heights (missing mid-rails on scaffolding) and bypassed Energy Isolation (LOTO during motor overhaul).'}

Instructions:
1. Start with an authoritative greeting (e.g. "Good morning team...").
2. Mention the specific risks based on recent precursors at Oil India sites (Duliajan, Digboi, Bagjan).
3. Explicitly reference applicable IOGP Life-Saving Rules (e.g. Working at Height, Energy Isolation, Safe Mechanical Lifting).
4. Provide 3 clear, actionable takeaways for the crew.
5. End with a strong commitment to safety and Stop Work Authority (SWA), followed by "Any questions?".
6. Formulate 1 quick comprehension verification question with correct answer.

Return ONLY valid JSON with this exact structure:
{
  "title": "String (engaging title)",
  "speech": "String (the spoken speech formatted with natural paragraphs and markdown for key points)",
  "duration": "3 mins",
  "keyTakeaways": [
    "String (takeaway 1)",
    "String (takeaway 2)",
    "String (takeaway 3)"
  ],
  "comprehensionQuestion": "String",
  "comprehensionAnswer": "String"
}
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
      console.warn('Gemini API failed. Falling back to intelligent mock toolbox talk.', data?.error?.message);
      return res.status(200).json(getFallbackTalk(selectedTopic, selectedLang, selectedSite));
    }

    let aiText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!aiText) {
      return res.status(200).json(getFallbackTalk(selectedTopic, selectedLang, selectedSite));
    }

    aiText = aiText.replace(/```json/g, '').replace(/```/g, '').trim();
    const result = JSON.parse(aiText);

    return res.status(200).json(result);
  } catch (error) {
    console.error('Toolbox error:', error);
    return res.status(200).json(getFallbackTalk(selectedTopic, selectedLang, selectedSite));
  }
}

function getFallbackTalk(topic, lang, site) {
  if (lang === 'hi') {
    return {
      title: "फॉल हेज़ार्ड्स एवं एनर्जी आइसोलेशन (LOTO) पर विशेष ध्यान",
      duration: "3 मिनट",
      speech: `शुभ प्रभात टीम। आज की सुबह की शिफ्ट शुरू करने से पहले, मैं ${site} और पड़ोसी साइटों के कल के SIF-प्रिकर्सर विश्लेषण से सामने आए दो गंभीर मुद्दों पर बात करना चाहता हूँ।

पहला, ऊंचाई पर काम करने के दौरान अनुचित बैरिकेडिंग के मामले सामने आए हैं। आज किसी भी प्लेटफॉर्म या मचान पर कदम रखने से पहले दोहरी रेलिंग (dual-guardrails) और 100% हार्नेस हुक-अप का भौतिक सत्यापन अनिवार्य है।

दूसरा, मेंटेनेंस के दौरान बाईपास किए गए एनर्जी आइसोलेशन (LOTO) का मामला पकड़ा गया है। याद रखें: शून्य ऊर्जा सत्यापन (Zero Energy Verification) हमारा अनिवार्य नियम है। यदि लॉक सुरक्षित नहीं है तो काम तुरंत रोकें।

आज के मुख्य नियम:
1. काम शुरू करने से पहले वर्क परमिट और LOTO की दोबारा जांच करें।
2. 1.8 मीटर से ऊपर काम करते समय हमेशा सर्टिफाइड हार्नेस का उपयोग करें।
3. किसी भी असुरक्षित स्थिति पर 'स्टॉप वर्क अथॉरिटी' (SWA) का प्रयोग करें।

सतर्क रहें, एक-दूसरे का ख्याल रखें। क्या किसी का कोई सवाल है?`,
      keyTakeaways: [
        "प्लेटफॉर्म पर कदम रखने से पहले दोहरी गार्डरेल और हार्नेस सत्यापित करें।",
        "मेंटेनेंस से पहले शून्य ऊर्जा सत्यापन (LOTO) अनिवार्य है।",
        "असुरक्षित स्थिति दिखने पर तुरंत स्टॉप वर्क अथॉरिटी (SWA) लागू करें।"
      ],
      comprehensionQuestion: "आज प्लेटफॉर्म पर कदम रखने से पहले क्या सत्यापित करना अनिवार्य है?",
      comprehensionAnswer: "दोहरी रेलिंग और 100% हार्नेस हुक-अप की भौतिक जांच।"
    };
  }

  if (lang === 'as') {
    return {
      title: "উচ্চতাৰ বিপদ আৰু শক্তি বিচ্ছিন্নকৰণ (LOTO) ত বিশেষ সতৰ্কতা",
      duration: "৩ মিনিট",
      speech: `সুপ্রভাত সকলোলৈ। আজিৰ শিফ্ট আৰম্ভ কৰাৰ পূৰ্বে, কালিৰ SIF-পূৰ্বাভাস বিশ্লেষণৰ পৰা ${site} ত ধৰা পৰা দুটা গুৰুত্বপূৰ্ণ বিপদৰ ওপৰত সকলোৰে মনোযোগ আকৰ্ষণ কৰিব বিচাৰোঁ।

প্ৰথমতে, উচ্চতাত কাম কৰোঁতে বেৰিকেড নথকাৰ বাবে পৰাৰ আশংকা ধৰা পৰিছে। আজি যিকোনো প্লেটফৰ্মত উঠাৰ আগতে দুয়োটা ৰেলিং আৰু চেফটি হাৰ্নেচ পৰীক্ষা কৰা বাধ্যতামূলক।

দ্বিতীয়তে, শক্তি বিচ্ছিন্নকৰণ (LOTO) নকৰাকৈ মেচিন খোলাৰ প্ৰৱণতা দেখা গৈছে। শূন্য শক্তি নিশ্চিত নকৰাকৈ কোনো কাম আৰম্ভ নকৰিব।

আজিৰ মূল দায়িত্ব:
১. কামৰ আগতে ৱৰ্ক পাৰ্মিট আৰু LOTO নিশ্চিত কৰক।
২. উচ্চতাত কাম কৰোঁতে ১০০% টাই-অফ নিশ্চিত কৰক।
৩. কিবা বিপদ দেখিলে 'ষ্টপ ৱৰ্ক অথৰিটি' (SWA) ব্যৱহাৰ কৰক।

সকলোৱে নিজৰ আৰু সহকৰ্মীৰ সুৰক্ষাৰ প্ৰতি লক্ষ্য ৰাখক। কাৰোবাৰ কিবা প্ৰশ্ন আছেনে?`,
      keyTakeaways: [
        "উচ্চতাত কাম কৰাৰ পূৰ্বে দুয়োটা ৰেলিং আৰু হাৰ্নেচ পৰীক্ষা কৰক।",
        "মেচিন মেৰামতিৰ আগতে শূন্য শক্তি বিচ্ছিন্নকৰণ নিশ্চিত কৰক।",
        "অসুৰক্ষিত কাম দেখা পালে ষ্টপ ৱৰ্ক অথৰিটি (SWA) প্ৰয়োগ কৰক।"
      ],
      comprehensionQuestion: "প্লেটফৰ্মত উঠাৰ আগতে কি পৰীক্ষা কৰা বাধ্যতামূলক?",
      comprehensionAnswer: "দুয়োটা ৰেলিং আৰু ১০০% হাৰ্নেচ হুক-আপ।"
    };
  }

  // Default English
  return {
    title: "Focus on Fall Hazards & LOTO",
    duration: "3 mins",
    speech: `Good morning team. Before we begin today's shift at ${site}, I want to highlight two critical trends from yesterday's SIF-precursor analysis.

First, we intercepted multiple fall-hazard near-misses involving missing mid-rails and improper barricading. Anyone working at height today must physically verify dual-guardrails are in place and maintain 100% harness tie-off before stepping onto any platform.

Second, the NLP engine flagged a bypassed Energy Isolation (LOTO) event during motor maintenance. This is a critical IOGP Life-Saving Rule. Zero energy verification is mandatory—not optional. Do not proceed with maintenance if you cannot verify the lock is secure and energy dissipated.

Today's 3 non-negotiables:
1. Verify Permit-to-Work and applied LOTO locks before touching energized lines.
2. Inspect scaffold tags and barricades beneath work areas.
3. Exercise your Stop Work Authority (SWA) without hesitation if conditions change.

Let's keep our eyes open, look out for each other, and ensure everyone goes home safely today. Any questions?`,
    keyTakeaways: [
      "Physically verify dual-guardrails and 100% harness tie-off before stepping onto platforms.",
      "Zero energy verification is mandatory prior to any mechanical or electrical maintenance.",
      "Invoke Stop Work Authority (SWA) immediately upon sighting uncertified equipment or bypassed controls."
    ],
    comprehensionQuestion: "What is mandatory before stepping onto a platform today?",
    comprehensionAnswer: "Physical verification of dual-guardrails and 100% harness tie-off."
  };
}
