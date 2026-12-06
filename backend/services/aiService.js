const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const modelName = process.env.GEMINI_MODEL || 'gemini-3.1-flash-lite';
const fallbackModels = Array.from(new Set([
  modelName,
  'gemini-3.5-flash-lite',
  'gemini-2.5-flash-lite',
  'gemini-2.5-flash',
  'gemini-flash-lite-latest'
]));

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function isTransientAIError(error) {
  const msg = String(error?.message || '').toLowerCase();
  const status = error?.status || error?.statusCode;
  return (
    status === 429 ||
    status === 500 ||
    status === 503 ||
    status === 504 ||
    msg.includes('503') ||
    msg.includes('429') ||
    msg.includes('service unavailable') ||
    msg.includes('high demand') ||
    msg.includes('overloaded') ||
    msg.includes('rate limit')
  );
}

async function callModelWithFallback(prompt) {
  let lastError;
  for (const candidateModel of fallbackModels) {
    const model = genAI.getGenerativeModel({ model: candidateModel });
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
      } catch (error) {
        lastError = error;
        if (!isTransientAIError(error)) {
          throw error;
        }
        if (attempt === 0) {
          await sleep(500);
        }
      }
    }
    console.warn(`AI model ${candidateModel} unavailable, trying next fallback...`);
  }
  throw lastError;
}

const languageInstructions = {
  en: 'Respond in English.',
  hi: 'Respond in Hindi (Devanagari script).',
  te: 'Respond in Telugu.',
  ta: 'Respond in Tamil.',
  kn: 'Respond in Kannada.',
  ml: 'Respond in Malayalam.',
  mr: 'Respond in Marathi.',
  gu: 'Respond in Gujarati.',
  pa: 'Respond in Punjabi (Gurmukhi script).',
  bn: 'Respond in Bengali.',
  ur: 'Respond in Urdu.',
  or: 'Respond in Odia.',
  as: 'Respond in Assamese.',
  kok: 'Respond in Konkani.',
  ne: 'Respond in Nepali.',
  mni: 'Respond in Manipuri (Meitei script).',
  sa: 'Respond in Sanskrit (Devanagari script).'
};

const supportedLanguages = [
  { code: 'en', label: 'English', voiceLocale: 'en-IN' },
  { code: 'hi', label: 'Hindi', voiceLocale: 'hi-IN' },
  { code: 'te', label: 'Telugu', voiceLocale: 'te-IN' },
  { code: 'ta', label: 'Tamil', voiceLocale: 'ta-IN' },
  { code: 'kn', label: 'Kannada', voiceLocale: 'kn-IN' },
  { code: 'ml', label: 'Malayalam', voiceLocale: 'ml-IN' },
  { code: 'mr', label: 'Marathi', voiceLocale: 'mr-IN' },
  { code: 'gu', label: 'Gujarati', voiceLocale: 'gu-IN' },
  { code: 'pa', label: 'Punjabi', voiceLocale: 'pa-IN' },
  { code: 'bn', label: 'Bengali', voiceLocale: 'bn-IN' },
  { code: 'ur', label: 'Urdu', voiceLocale: 'ur-IN' },
  { code: 'or', label: 'Odia', voiceLocale: 'or-IN' },
  { code: 'as', label: 'Assamese', voiceLocale: 'as-IN' },
  { code: 'kok', label: 'Konkani', voiceLocale: 'kok-IN' },
  { code: 'ne', label: 'Nepali', voiceLocale: 'ne-IN' },
  { code: 'mni', label: 'Manipuri', voiceLocale: 'mni-IN' },
  { code: 'sa', label: 'Sanskrit', voiceLocale: 'sa-IN' }
];

async function generateContent(prompt, language = 'en') {
  try {
    const langInstruction = languageInstructions[language] || languageInstructions.en;
    const fullPrompt = `${langInstruction}\n\n${prompt}`;

    return await callModelWithFallback(fullPrompt);
  } catch (error) {
    console.error('AI Generation Error:', error);
    throw new Error('AI service is temporarily busy. Please try again in a moment.');
  }
}

async function generateStructuredResponse(prompt, language = 'en') {
  try {
    const langInstruction = languageInstructions[language] || languageInstructions.en;
    const fullPrompt = `${langInstruction}

${prompt}

Respond with a valid JSON object. Do not include any text outside the JSON.`;

    let text = await callModelWithFallback(fullPrompt);

    // Extract JSON from markdown code blocks if present
    const jsonMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (jsonMatch) {
      text = jsonMatch[1].trim();
    } else {
      const firstBrace = text.indexOf('{');
      const lastBrace = text.lastIndexOf('}');
      if (firstBrace !== -1 && lastBrace > firstBrace) {
        text = text.slice(firstBrace, lastBrace + 1);
      }
    }

    // Try to parse as JSON
    try {
      return JSON.parse(text);
    } catch {
      console.error('JSON Parse Error:', text);
      throw new Error('Failed to parse AI response as JSON');
    }
  } catch (error) {
    console.error('AI Structured Response Error:', error);
    if (isTransientAIError(error)) {
      throw new Error('AI service is temporarily experiencing high demand. Please try again in a moment.');
    }
    throw error;
  }
}

async function detectLanguage(text) {
  try {
    const prompt = `Detect the language of the following text. Respond with only the ISO 639-1 or ISO 639-2 language code (e.g., 'en', 'hi', 'te', 'ta', 'kn', 'ml', 'mr', 'gu', 'pa', 'bn', 'ur', 'or', 'as', 'kok', 'ne', 'mni', 'sa'):

"${text}"`;

    const raw = await callModelWithFallback(prompt);
    const code = raw.trim().toLowerCase();

    // Validate it's a known language
    const knownLanguages = Object.keys(languageInstructions);
    return knownLanguages.includes(code) ? code : 'en';
  } catch {
    return 'en';
  }
}

module.exports = {
  generateContent,
  generateStructuredResponse,
  detectLanguage,
  languageInstructions,
  supportedLanguages,
  modelName
};
