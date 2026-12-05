export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://dexter-translate.vercel.app"
);

export const siteName = "Dexter";
export const siteAlternateName = "Dexter Translate";
export const siteTitle = `${siteName}: Sign Language Translator`;
export const siteDescription =
  "Dexter is a free, browser-based sign language translator. It turns American Sign Language (ASL) fingerspelling and Cambodian Sign Language (CSL) signs into English and Khmer text in real time, with a visual sign dictionary for learning.";

export function absoluteUrl(path) {
  return new URL(path, siteUrl).toString();
}

export const languageNames = {
  asl: "American Sign Language",
  csl: "Cambodian Sign Language"
};

export function signDexTitle(language) {
  return `SignDex | ${language.toUpperCase()}`;
}

export function signMeaning(entry) {
  return entry.translation || entry.word;
}

export function signDescription(entry, language) {
  const languageName = languageNames[language];
  const code = language.toUpperCase();
  if (entry.category === "Alphabet") {
    return `How to fingerspell the letter ${entry.word} in ${languageName} (${code}), with a hand shape reference from Dexter's SignDex dictionary.`;
  }
  const hasVideo = entry.media.some((item) => item.type === "video");
  const format = hasVideo ? "video" : "picture";
  if (language === "csl" && entry.translation) {
    return `How to sign "${entry.translation}" (${entry.word}) in ${languageName} (${code}). Watch the ${format} demonstration in Dexter's SignDex dictionary.`;
  }
  return `How to sign "${signMeaning(entry)}" in ${languageName} (${code}). Watch the ${format} demonstration in Dexter's SignDex dictionary.`;
}
