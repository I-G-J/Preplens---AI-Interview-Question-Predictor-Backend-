const axios = require('axios');

const HUGGINGFACE_API_KEY = process.env.HUGGINGFACE_API_KEY || process.env.HuggingFace_API_KEY;
// Use the correct Inference API endpoint for text generation
const HUGGINGFACE_MODEL = process.env.HUGGINGFACE_MODEL || 'google/flan-t5-large';
const HUGGINGFACE_FALLBACK_MODEL = process.env.HUGGINGFACE_FALLBACK_MODEL || 'gpt2-large';
const HUGGINGFACE_BASE_URL = 'https://api-inference.huggingface.co/models';
const HUGGINGFACE_URL = `${HUGGINGFACE_BASE_URL}/${HUGGINGFACE_MODEL}`;
const HUGGINGFACE_FALLBACK_URL = `${HUGGINGFACE_BASE_URL}/${HUGGINGFACE_FALLBACK_MODEL}`;

async function callHuggingFace(url, prompt, timeout = 180000) {
  const payload = {
    inputs: prompt,
    parameters: {
      max_new_tokens: 180,
      return_full_text: false,
      temperature: 0.8,
    },
  };

  const response = await axios.post(url, payload, {
    headers: {
      Authorization: `Bearer ${HUGGINGFACE_API_KEY}`,
      'Content-Type': 'application/json',
    },
    timeout,
  });

  const data = response.data;
  if (typeof data === 'string') {
    return data;
  }

  if (Array.isArray(data) && data.length > 0 && data[0].generated_text) {
    return data[0].generated_text;
  }

  if (data.generated_text) {
    return data.generated_text;
  }

  if (data.error) {
    throw new Error(`HF API error: ${data.error}`);
  }

  throw new Error('Unexpected Hugging Face response format');
}

async function generateQuestions(skill, difficulty, count = 5) {
  if (!HUGGINGFACE_API_KEY) {
    throw new Error('HuggingFace API key not set');
  }

  const prompt = `Generate ${count} ${difficulty} level interview questions for ${skill}. Make them practical, real-world, and interview-focused. Return as a numbered list with one question per line.`;

  const urlsToTry = [HUGGINGFACE_URL];
  if (HUGGINGFACE_FALLBACK_MODEL !== HUGGINGFACE_MODEL) {
    urlsToTry.push(HUGGINGFACE_FALLBACK_URL);
  }

  let text = '';
  let lastError = null;

  for (const url of urlsToTry) {
    try {
      text = await callHuggingFace(url, prompt);
      break;
    } catch (error) {
      lastError = error;
      console.warn('HuggingFace request failed for', url, '-', error.message || error);
    }
  }

  if (!text) {
    console.error('HuggingFace generation failed for all configured models:', {
      primaryModel: HUGGINGFACE_MODEL,
      fallbackModel: HUGGINGFACE_FALLBACK_MODEL,
      error: lastError?.message || lastError,
    });
    return [];
  }

  const questions = text
    .split(/\n|\r\n/)
    .map(line => line.replace(/^\s*\d+\.\s*/, '').trim())
    .filter(line => line.length > 8)
    .slice(0, count);

  return questions;
}

async function verifyHuggingFaceConnectivity() {
  if (!HUGGINGFACE_API_KEY) {
    return { ok: false, message: 'HuggingFace API key not set' };
  }

  const prompt = 'Ping';
  const endpoints = [
    { name: 'primary', url: HUGGINGFACE_URL, model: HUGGINGFACE_MODEL },
  ];

  if (HUGGINGFACE_FALLBACK_MODEL !== HUGGINGFACE_MODEL) {
    endpoints.push({ name: 'fallback', url: HUGGINGFACE_FALLBACK_URL, model: HUGGINGFACE_FALLBACK_MODEL });
  }

  const results = [];
  let ok = false;
  let selected = null;

  for (const endpoint of endpoints) {
    try {
      await callHuggingFace(endpoint.url, prompt, 10000);
      results.push({
        name: endpoint.name,
        ok: true,
        model: endpoint.model,
        url: endpoint.url,
      });
      ok = true;
      if (!selected) selected = endpoint.name;
      break;
    } catch (error) {
      results.push({
        name: endpoint.name,
        ok: false,
        model: endpoint.model,
        url: endpoint.url,
        error: error.message || String(error),
      });
    }
  }

  const failedAttempt = results.find((item) => item.ok === false);
  const message = ok
    ? `Hugging Face reachable via ${selected} model: ${results.find((item) => item.ok).model}`
    : 'Unable to reach any configured Hugging Face model endpoints';
  const error = failedAttempt ? failedAttempt.error : null;

  return {
    ok,
    selected: selected || null,
    attempts: results,
    message,
    error,
  };
}

module.exports = {
  generateQuestions,
  verifyHuggingFaceConnectivity,
};
