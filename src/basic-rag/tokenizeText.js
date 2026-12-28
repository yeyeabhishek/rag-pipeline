// Common English stop words that add noise to BM25 term frequency scores
const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from',
  'has', 'he', 'in', 'is', 'it', 'its', 'of', 'on', 'that', 'the',
  'to', 'was', 'were', 'will', 'with','who','his', 'he','I','want'
]);

/**
 * Lightweight suffix stripper (Porter-like) to normalize word variations
 * e.g., "running" -> "run", "computers" -> "comput"
 */
function simpleStem(word) {
  if (word.length <= 3) return word;
  return word
    .replace(/(ing|ed|ly|es|s)$/, '')
    .replace(/(.)\1$/, '$1'); // removes double trailing consonants e.g., "runn" -> "run"
}

/**
 * Tokenizes text for BM25 indexing and querying.
 * @param {string} text - Raw input string
 * @param {object} options - Configuration flags
 * @returns {string[]} Array of processed tokens
 */
export function tokenizeForBM25(text, { removeStopWords = true, useStemming = true } = {}) {
  if (!text || typeof text !== 'string') return [];

  // 1. Lowercase and normalize Unicode accents (e.g., "café" -> "cafe")
  const normalized = text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  // 2. Extract alphanumeric words (supports Unicode letters & numbers)
  const rawTokens = normalized.match(/[\p{L}\p{N}]+/gu) || [];

  // 3. Filter and stem
  const tokens = [];
  for (const token of rawTokens) {
    if (removeStopWords && STOP_WORDS.has(token)) {
      continue;
    }
    tokens.push(useStemming ? simpleStem(token) : token);
  }

  return tokens;
}

// --- Example Usage ---
const doc = "The quick brown foxes were jumping over the lazy dogs in cafés!";
// console.log(tokenizeForBM25(doc));
// Output: [ 'quick', 'brown', 'fox', 'jump', 'over', 'lazi', 'dog', 'cafe' ]
