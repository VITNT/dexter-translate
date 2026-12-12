export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://dexter.visott.com"
);

export const siteName = "Dexter Translate";
export const siteAlternateName = "Dexter";
export const socialLinks = [
  { name: "Facebook", url: "https://www.facebook.com/profile.php?id=61597556667769" },
  { name: "YouTube", url: "https://www.youtube.com/@dexter-app" }
];
export const siteTitle = `${siteName} | Free ASL Fingerspelling Translator & CSL Dictionary`;
export const siteDescription =
  "Translate ASL fingerspelling into text with your camera for free. Learn American and Cambodian Sign Language with Dexter’s visual dictionaries and flashcards.";

export function absoluteUrl(path) {
  return new URL(path, siteUrl).toString();
}

export const languageNames = {
  asl: "American Sign Language",
  csl: "Cambodian Sign Language"
};

export function signDexTitle(language) {
  return `${languageNames[language]} (${language.toUpperCase()}) Dictionary | Dexter Translate`;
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
