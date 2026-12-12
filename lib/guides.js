export const guides = {
  "asl-translator": {
    title: "Free ASL Fingerspelling Translator",
    description: "Use your camera to turn ASL letters into text. Try a three-letter word and learn how to check the result without installing an app."
  },
  "asl-alphabet": {
    title: "ASL Alphabet from A to Z",
    description: "See all 26 letters of the American Sign Language alphabet, including animations for J and Z. Practice spelling your name with a camera."
  },
  "cambodian-sign-language": {
    title: "Learn Cambodian Sign Language (CSL)",
    description: "Practice Cambodian Sign Language greetings and everyday questions with video demonstrations, Khmer words and English translations."
  },
  "how-it-works": {
    title: "How Dexter Recognizes ASL Letters",
    description: "Follow a letter from the camera to the text box. Learn what the hold indicator means, how to repeat a letter and why a guess may change."
  },
  about: {
    title: "About Dexter Translate",
    description: "Learn what Dexter Translate can recognize today, what’s still in development and how SignDex helps you practice ASL and Cambodian Sign Language."
  }
};

export function guideMetadata(slug) {
  const { title, description } = guides[slug];
  return {
    title: slug === "about" ? { absolute: title } : title,
    description,
    alternates: { canonical: "/" + slug },
    openGraph: { title, description, url: "/" + slug },
    twitter: { card: "summary_large_image", title, description }
  };
}
