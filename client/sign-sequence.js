import { signDictionary } from "./sign-dictionary.js";

function tokens(text) {
  return text.normalize().replaceAll("’", "'").match(/[\p{L}\p{M}\p{N}]+(?:'[\p{L}\p{M}]+)*/gu) ?? [];
}

function indexSigns(entries) {
  const signs = new Map();
  let longest = 1;
  for (const entry of entries) {
    const video = entry.media.find(item => item.type === "video");
    if (!video) continue;
    for (const name of [entry.word, entry.translation, ...entry.aliases]) {
      if (!name) continue;
      const words = tokens(name.toLowerCase());
      signs.set(words.join(" "), { label: entry.word, media: video });
      longest = Math.max(longest, words.length);
    }
  }
  return { signs, longest };
}

const catalogs = { asl: indexSigns(signDictionary.asl), csl: indexSigns(signDictionary.csl) };
const alphabet = new Map(signDictionary.asl
  .filter(entry => entry.category === "Alphabet")
  .map(entry => [entry.word, entry.media[0]]));

export function signSequence(text, language) {
  const { signs, longest } = catalogs[language];
  const words = tokens(text);
  const steps = [];
  const missing = [];
  for (let i = 0; i < words.length;) {
    // A phrase like "drink water" has its own recording.
    let size = Math.min(longest, words.length - i);
    let match;
    while (size > 0) {
      match = signs.get(words.slice(i, i + size).join(" ").toLowerCase());
      if (match) break;
      size--;
    }
    if (match) {
      steps.push({ ...match, input: words.slice(i, i + size).join(" ") });
      i += size;
      continue;
    }

    const input = words[i++];
    if (language === "asl" && /^[a-z]+$/i.test(input)) {
      for (const label of input.toUpperCase()) {
        steps.push({ label, input, media: alphabet.get(label) });
      }
    } else {
      missing.push(input);
    }
  }
  return { steps, missing };
}
