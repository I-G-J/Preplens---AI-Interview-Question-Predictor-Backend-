const DEFAULT_SKILLS = [
  'javascript', 'node.js', 'node', 'react', 'express', 'mongodb', 'sql', 'nosql', 'docker',
  'kubernetes', 'python', 'java', 'c++', 'html', 'css', 'typescript', 'aws', 'azure', 'gcp',
  'git', 'rest', 'graphql', 'redux', 'next.js', 'nestjs', 'django', 'flask', 'linux', 'api', 'serverless',
  'microservices', 'testing', 'jest', 'mocha', 'backend', 'frontend', 'devops', 'ci/cd', 'ci', 'cd', 'ci cd',
  'github actions', 'gitlab ci', 'jenkins', 'ansible', 'prometheus', 'grafana', 'elk', 'elastic stack',
  'gitops', 'devsecops', 'argocd', 'helm', 'sre', 'site reliability engineering', 'monitoring', 'observability',
  'terraform',
  'sales', 'marketing', 'human resources', 'hr', 'recruitment', 'account management', 'customer success', 'client relations',
  'office administration', 'executive assistant', 'training', 'learning and development', 'project management', 'business development',
  'operations', 'supply chain', 'event management', 'public relations', 'hospitality', 'finance',
  'machine learning', 'ml', 'artificial intelligence', 'ai', 'data science', 'data engineering', 'deep learning',
  'natural language processing', 'nlp', 'tensorflow', 'pytorch', 'scikit-learn', 'sklearn', 'pandas', 'numpy',
  'computer vision', 'cv', 'recommendation systems', 'recommendation', 'recommender systems',
  'analytics', 'data analytics', 'big data', 'feature engineering', 'mlops', 'mlo', 'mlops tooling',
  'kubeflow', 'mlflow', 'airflow', 'explainable ai', 'explainability', 'model explainability',
  'ai infrastructure', 'dataops', 'model deployment', 'model serving', 'model interpretability',
  'computer vision deployment', 'business intelligence',
  'customer service', 'customer support', 'technical support', 'remote support', 'help desk', 'call center',
  'logistics', 'quality assurance', 'crm', 'ticketing', 'order management', 'customer experience'
];

const STOPWORDS = new Set([
  'the', 'and', 'for', 'with', 'from', 'that', 'this', 'have', 'has', 'been', 'will',
  'must', 'should', 'can', 'may', 'you', 'your', 'their', 'yourself', 'years', 'year',
  'experience', 'skills', 'role', 'job', 'team', 'work', 'working', 'including', 'required',
  'responsibilities', 'responsibility', 'qualifications', 'qualification', 'strong', 'excellent',
  'ability', 'problem', 'problems', 'development'
]);

function cleanJD(jdText = '') {
  if (!jdText || typeof jdText !== 'string') return '';
  let cleaned = jdText
    .replace(/\r\n|\r/g, ' ') // unify newlines
    .replace(/[^\w\s\.,;:\-\(\)\[\]]+/g, ' ') // remove weird chars except punctuation
    .replace(/\s+/g, ' ') // collapse spaces
    .trim();
  return cleaned;
}

function escapeRegex(value = '') {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function normalizeSearchText(value = '') {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function containsWholeWord(text = '', word = '') {
  if (!text || !word) return false;
  const normalizedText = normalizeSearchText(text);
  const normalizedWord = normalizeSearchText(word);
  return new RegExp(`\\b${escapeRegex(normalizedWord)}\\b`, 'i').test(normalizedText);
}

function chunkText(jdText = '', minWords = 300, maxWords = 500) {
  const words = jdText.split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];

  const chunks = [];
  let i = 0;
  while (i < words.length) {
    const end = Math.min(i + maxWords, words.length);
    chunks.push(words.slice(i, end).join(' '));
    i = end;
  }

  return chunks;
}

function getSectionText(jdText = '', sectionName) {
  const matches = jdText.match(new RegExp(`${sectionName}\\s*[:\-]?\\s*(.*?)($|requirements|responsibilities|qualifications|\n\n)`, 'is'));
  if (!matches) return '';
  return matches[1].trim();
}

function extractSkills(jdText = '') {
  const cleaned = cleanJD(jdText).toLowerCase();
  const words = cleaned.split(/\s+/);

  const topText = words.slice(0, 150).join(' ');
  const requirementsText = getSectionText(cleaned, 'requirements') || getSectionText(cleaned, 'qualification') || '';
  const responsibilitiesText = getSectionText(cleaned, 'responsibilities') || getSectionText(cleaned, 'responsibility') || '';

  const possibleSkills = [...new Set(DEFAULT_SKILLS.map(s => s.toLowerCase()))];

  const scoreMap = new Map();

  function bump(skill, amount = 1) {
    if (!skill) return;
    const key = skill.toLowerCase();
    scoreMap.set(key, (scoreMap.get(key) || 0) + amount);
  }

  const tokens = cleaned.split(/[\s,.;:()\[\]]+/).filter(Boolean);
  for (const token of tokens) {
    if (possibleSkills.includes(token)) {
      bump(token, 2); // frequency weight
    }
  }

  for (const skill of possibleSkills) {
    if (containsWholeWord(requirementsText, skill)) bump(skill, 5);
    if (containsWholeWord(responsibilitiesText, skill)) bump(skill, 4);
    if (containsWholeWord(topText, skill)) bump(skill, 3);
  }

  const strongMatchPatterns = [
    { phrase: 'customer service', skill: 'customer service', weight: 8 },
    { phrase: 'customer support', skill: 'customer service', weight: 8 },
    { phrase: 'technical support', skill: 'technical support', weight: 7 },
    { phrase: 'remote support', skill: 'remote support', weight: 6 },
    { phrase: 'help desk', skill: 'help desk', weight: 6 },
    { phrase: 'call center', skill: 'customer service', weight: 7 },
    { phrase: 'logistics', skill: 'logistics', weight: 6 },
    { phrase: 'quality improvement', skill: 'quality assurance', weight: 7 },
    { phrase: 'crm', skill: 'crm', weight: 6 },
    { phrase: 'ticketing', skill: 'ticketing', weight: 6 },
    { phrase: 'order management', skill: 'order management', weight: 6 },
    { phrase: 'customer experience', skill: 'customer experience', weight: 7 }
  ];

  for (const pattern of strongMatchPatterns) {
    if (cleaned.includes(pattern.phrase)) bump(pattern.skill, pattern.weight);
  }

  // Fallback: direct detection based on whole-word matches
  for (const skill of possibleSkills) {
    if (containsWholeWord(cleaned, skill) && !scoreMap.has(skill)) {
      bump(skill, 2);
    }
  }

  let sortedSkills = [...scoreMap.entries()]
    .filter(([, score]) => score > 0)
    .sort((a, b) => b[1] - a[1])
    .map(([skill]) => skill);

  if (sortedSkills.length === 0) {
    const tokenCounts = new Map();
    const tokens = cleaned.split(/[^a-z0-9]+/i).filter(Boolean);

    for (const token of tokens) {
      const lowerToken = token.toLowerCase();
      if (lowerToken.length < 3 || STOPWORDS.has(lowerToken) || /^[0-9]+$/.test(lowerToken)) continue;
      tokenCounts.set(lowerToken, (tokenCounts.get(lowerToken) || 0) + 1);
    }

    sortedSkills = [...tokenCounts.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([token]) => token)
      .slice(0, 5);

    if (sortedSkills.length === 0) {
      sortedSkills = possibleSkills.slice(0, 5);
    }
  }

  return [...new Set(sortedSkills)].slice(0, 5);
}

function extractResponsibilitySnippet(jdText = '') {
  const responsibilitiesText = getSectionText(jdText.toLowerCase(), 'responsibilities') || getSectionText(jdText.toLowerCase(), 'responsibility');
  if (!responsibilitiesText) return 'a key responsibility from the job description';

  const sentences = responsibilitiesText.split(/[\.!?]+/).map(s => s.trim()).filter(Boolean);
  if (sentences.length === 0) return 'a key responsibility from the job description';
  return sentences[0];
}

module.exports = {
  cleanJD,
  chunkText,
  extractSkills,
  extractResponsibilitySnippet,
  DEFAULT_SKILLS,
};
