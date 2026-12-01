/* ai.js — sugestão de specs do carro real via IA (opcional, precisa de internet
   e de uma chave de API que o próprio usuário cola nas Configurações).
   A chave nunca sai do aparelho, exceto na chamada direta pro provedor escolhido. */

const AI_DEFAULT_MODELS = {
  anthropic: 'claude-haiku-4-5-20251001',
  openai: 'gpt-5.4-mini',
  gemini: 'gemini-3.8-flash',
};

const AI_PROVIDER_LABELS = {
  anthropic: 'Claude (Anthropic)',
  openai: 'OpenAI (ChatGPT)',
  gemini: 'Google Gemini',
};

function buildPrompt({ brand, model, year, lang }) {
  const car = `${brand} ${model}`.trim();
  const shape = '{"brand":"...","model":"...","modelYear":"...","engine":"...","horsepower":"...","torque":"...","topSpeed":"...","zeroToHundred":"...","bodyType":"...","otherSpecs":"..."}';
  if (lang === 'en') {
    return `You are a technical automobile catalog. Give me the real specifications of the car "${car}"${year ? ` (year/generation ${year})` : ''}.
Reply ONLY with a valid JSON object, no markdown, no text before or after, in this exact shape:
${shape}
Rules: use short English text in each field (e.g. horsepower: "450 hp", engine: "5.0 naturally aspirated V8"). If you are not sure of a figure, write "unconfirmed" in that field instead of inventing a number. Include nothing besides the JSON.`;
  }
  return `Você é um catálogo técnico de automóveis. Me dê as especificações reais do carro "${car}"${year ? ` (ano/geração ${year})` : ''}.
Responda SOMENTE com um objeto JSON válido, sem markdown, sem texto antes ou depois, no formato exato:
${shape}
Regras: use texto curto em português do Brasil em cada campo (ex: horsepower: "450 cv", engine: "5.0 V8 aspirado"). Se não tiver certeza de um dado, escreva "não confirmado" nesse campo em vez de inventar um número. Não inclua nada além do JSON.`;
}

function buildClipboardPrompt({ brand, model, year, lang }) {
  const car = `${brand} ${model}`.trim();
  const shape = '{"brand":"...","model":"...","modelYear":"...","engine":"...","horsepower":"...","torque":"...","topSpeed":"...","zeroToHundred":"...","bodyType":"...","otherSpecs":"..."}';
  if (lang === 'en') {
    return `Give me the real specifications of the car "${car}"${year ? ` (year/generation ${year})` : ''}.

Use metric units only, never imperial: horsepower in cv, torque in kgf·m, speed in km/h, acceleration as seconds from 0 to 100 km/h. If the engine is turbocharged, put boost pressure in kgf/cm² inside other specs.

Reply first with a short list:
- Engine: ...
- Horsepower: ... cv
- Torque: ... kgf·m
- 0 to 100 km/h: ... s
- Top speed: ... km/h
- Body: ...
- Other specs: ...

At the end, include only a JSON object in this exact shape, with nothing after it:
${shape}

Use short English text in each field (e.g. horsepower: "450 cv", torque: "55 kgf·m", topSpeed: "250 km/h", otherSpecs: "boost 1.2 kgf/cm²"). If you are not sure of a figure, write "unconfirmed" in that field instead of inventing a number.`;
  }
  return `Me dê as especificações reais do carro "${car}"${year ? ` (ano/geração ${year})` : ''}.

Use somente o sistema métrico, nunca unidades imperiais: potência em cv, torque em kgf·m, velocidade em km/h, aceleração em segundos de 0 a 100 km/h. Se o motor for turbo, coloque a pressão de sobrealimentação em kgf/cm² nas outras specs.

Responda primeiro com uma lista curta:
- Motorização: ...
- Potência: ... cv
- Torque: ... kgf·m
- 0 a 100 km/h: ... s
- Velocidade máxima: ... km/h
- Carroceria: ...
- Outras specs: ...

No final, inclua somente um JSON neste formato exato, sem texto depois dele:
${shape}

Use texto curto em português do Brasil em cada campo (ex: horsepower: "450 cv", torque: "55 kgf·m", topSpeed: "250 km/h", otherSpecs: "pressão 1,2 kgf/cm²"). Se não tiver certeza de um dado, escreva "não confirmado" nesse campo em vez de inventar um número.`;
}

function extractJson(text) {
  const cleaned = text.replace(/```json|```/g, '').trim();
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start === -1 || end === -1) throw new Error(t('ai.badJson'));
  return JSON.parse(cleaned.slice(start, end + 1));
}

async function callAnthropic({ apiKey, model, prompt }) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model,
      max_tokens: 500,
      messages: [{ role: 'user', content: prompt }],
    }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.message || t('ai.errAnthropic', { status: res.status }));
  const text = (data.content || []).map((b) => b.text || '').join('\n');
  return extractJson(text);
}

async function callOpenAI({ apiKey, model, prompt }) {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [{ role: 'user', content: prompt }],
    }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.message || t('ai.errOpenAI', { status: res.status }));
  const text = data.choices?.[0]?.message?.content || '';
  return extractJson(text);
}

async function callGemini({ apiKey, model, prompt }) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.message || t('ai.errGemini', { status: res.status }));
  const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text).join('\n') || '';
  return extractJson(text);
}

const AI = {
  DEFAULT_MODELS: AI_DEFAULT_MODELS,
  PROVIDER_LABELS: AI_PROVIDER_LABELS,

  clipboardPrompt({ brand, model, year }) {
    const settings = Settings.get();
    return buildClipboardPrompt({
      brand,
      model,
      year,
      lang: settings.lang === 'en' ? 'en' : 'pt',
    });
  },

  parseReply(text) {
    return extractJson(text);
  },

  async suggestSpecs({ brand, model, year }) {
    const settings = Settings.get();
    if (!settings.apiKey) {
      throw new Error(t('ai.noKey'));
    }
    if (!brand && !model) {
      throw new Error(t('ai.needCar'));
    }
    const prompt = buildPrompt({ brand, model, year, lang: settings.lang === 'en' ? 'en' : 'pt' });
    const usedModel = settings.model || AI_DEFAULT_MODELS[settings.provider];
    const args = { apiKey: settings.apiKey, model: usedModel, prompt };
    if (settings.provider === 'openai') return callOpenAI(args);
    if (settings.provider === 'gemini') return callGemini(args);
    return callAnthropic(args);
  },
};
