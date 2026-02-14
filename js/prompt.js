// Prompt generation module for the Children's Literacy Newsletter Generation System

// Simplified prompt template - removed markdown formatting that may cause API validation issues
const PROMPT_TEMPLATE = `A4 vertical children's literacy newsletter poster for {{主题/场景}} with title "{{标题}}". Style: educational poster for 5-9 year olds learning Chinese vocabulary. Main illustration: cute cartoon scene showing {{主题/场景}} with warm, bright colors. Include a friendly cartoon character interacting naturally with the scene. Clear object boundaries for vocabulary labels. Important: Add Chinese vocabulary labels near objects - first line pinyin with tones, second line simplified Chinese characters. Label style: colorful sticker style, clear and readable, white background with dark text.

Objects to include:

Core objects: {{核心词汇列表}}

Common items: {{常见物品列表}}

Environment elements: {{环境词汇列表}}

Art style: children's picture book style, high saturation colors, warm tone. 8k resolution, high detail, vector illustration, clean lines. Educational poster layout suitable for vocabulary learning.`;

/**
 * Format vocabulary items into a string list
 * @param {Array} items - Array of {hanzi, pinyin} objects
 * @returns {string} Formatted string like "pinyin1 汉字1, pinyin2 汉字2, ..."
 */
function formatVocabularyList(items) {
  return items.map(item => `${item.pinyin} ${item.hanzi}`).join(', ');
}

/**
 * Generate complete prompt for literacy newsletter
 * @param {string} theme - The theme/scene name (e.g., "超市")
 * @param {string} title - The main title for the newsletter
 * @param {Object} vocabulary - Vocabulary object with core, items, and environment arrays
 * @returns {string} Complete prompt string
 */
function generatePrompt(theme, title, vocabulary) {
  let prompt = PROMPT_TEMPLATE;

  // Replace theme/scene
  prompt = prompt.replace(/{{主题\/场景}}/g, theme);

  // Replace title
  prompt = prompt.replace(/{{标题}}/g, title);

  // Replace vocabulary lists
  prompt = prompt.replace(/{{核心词汇列表}}/g, formatVocabularyList(vocabulary.core));
  prompt = prompt.replace(/{{常见物品列表}}/g, formatVocabularyList(vocabulary.items));
  prompt = prompt.replace(/{{环境词汇列表}}/g, formatVocabularyList(vocabulary.environment));

  return prompt;
}

/**
 * Generate prompt using scene data from vocabulary library
 * @param {string} sceneKey - Scene key (e.g., "supermarket")
 * @param {string} customTitle - Custom title provided by user (optional)
 * @returns {string} Complete prompt string
 */
function generatePromptFromScene(sceneKey, customTitle = null) {
  const sceneData = VOCABULARY[sceneKey];
  if (!sceneData) {
    throw new Error(`Scene not found: ${sceneKey}`);
  }

  const title = customTitle || sceneData.titles[0];
  return generatePrompt(sceneData.theme, title, sceneData.vocabulary);
}

/**
 * Validate prompt before sending to API
 * @param {string} prompt - The prompt to validate
 * @returns {Object} { valid: boolean, error?: string }
 */
function validatePrompt(prompt) {
  if (!prompt || prompt.trim().length === 0) {
    return { valid: false, error: 'Prompt cannot be empty' };
  }

  if (prompt.length > 20000) {
    return { valid: false, error: 'Prompt exceeds maximum length of 20000 characters' };
  }

  // Check if placeholders are still present
  if (prompt.includes('{{')) {
    return { valid: false, error: 'Prompt contains unresolved placeholders' };
  }

  return { valid: true };
}
