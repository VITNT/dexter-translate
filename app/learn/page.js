import Learn from "../../components/Learn";
import LearnRuntime from "../../components/LearnRuntime";
import StructuredData from "../../components/StructuredData";
import { languageNames, signDexTitle, siteUrl } from "../../lib/site";

function normalizeLanguage(value) {
  return value === "csl" ? "csl" : "asl";
}

export async function generateMetadata({ searchParams }) {
  const params = await searchParams;
  const language = normalizeLanguage(params?.lang);
  const title = signDexTitle(language);
  const description =
    language === "csl"
      ? "Learn Cambodian Sign Language (CSL) with video demonstrations of everyday Khmer signs, English translations, and flashcards in Dexter's free SignDex dictionary."
      : "Learn the American Sign Language (ASL) fingerspelling alphabet and common ASL words with pictures, videos, and flashcards in Dexter's free SignDex dictionary.";

  return {
    title: {
      absolute: title
    },
    description,
    alternates: {
      canonical: `/learn?lang=${language}`
    },
    openGraph: {
      title,
      description,
      url: `/learn?lang=${language}`
    }
  };
}

export default async function LearnPage({ searchParams }) {
  const params = await searchParams;
  const language = normalizeLanguage(params?.lang);
  const languageName = languageNames[language];

  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: `SignDex ${language.toUpperCase()} Dictionary`,
          url: new URL(`/learn?lang=${language}`, siteUrl).toString(),
          description: `Interactive ${languageName} visual dictionary and flashcards.`,
          educationalUse: "Practice",
          inLanguage: language === "csl" ? ["km", "en"] : "en"
        }}
      />
      <Learn initialLanguage={language} />
      <LearnRuntime />
    </>
  );
}
