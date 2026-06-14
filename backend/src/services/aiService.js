const Groq = require('groq-sdk');

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

async function analyzeWithAI(type, content) {
    const prompts = {
        url: `You are a cybersecurity expert. Analyze this URL for phishing/scam indicators: "${content}"
      
      Return ONLY valid JSON (no markdown, no explanation) in this exact format:
      {
        "threat_score": <number 0-100>,
        "result": "<safe|suspicious|dangerous>",
        "indicators": ["<indicator1>", "<indicator2>"],
        "recommendation": "<brief advice>",
        "summary": "<2-3 sentence analysis>"
      }`,

        email: `You are a cybersecurity expert. Analyze this email content for phishing indicators:
      "${content}"
      Return ONLY valid JSON (no markdown) in this exact format:
      {
        "scam_probability": <number 0-100>,
        "result": "<legitimate|suspicious|phishing>",
        "red_flags": ["<flag1>", "<flag2>"],
        "recommendation": "<brief advice>",
        "summary": "<2-3 sentence analysis>"
      }`,

        message: `You are a cybersecurity expert. Analyze this message for scam/fraud indicators:
      "${content}"
      Return ONLY valid JSON (no markdown) in this exact format:
      {
        "fraud_score": <number 0-100>,
        "result": "<legitimate|suspicious|scam>",
        "red_flags": ["<flag1>", "<flag2>"],
        "recommendation": "<brief advice>",
        "summary": "<2-3 sentence analysis>"
      }`,

        job: `You are a cybersecurity expert. Analyze this job posting for fake/scam indicators:
      "${content}"
      Return ONLY valid JSON (no markdown) in this exact format:
      {
        "trust_score": <number 0-100>,
        "result": "<legitimate|suspicious|fake>",
        "red_flags": ["<flag1>", "<flag2>"],
        "recommendation": "<brief advice>",
        "summary": "<2-3 sentence analysis>"
      }`
    };

    const response = await groq.chat.completions.create({
        model: 'llama-3.3-70b-versatile',
        messages: [{ role: 'user', content: prompts[type] }],
        temperature: 0.3,
        max_tokens: 1024,
    });

    const text = response.choices[0].message.content.trim()
        .replace(/```json/g, '')
        .replace(/```/g, '')
        .trim();

    return JSON.parse(text);
}

module.exports = { analyzeWithAI };