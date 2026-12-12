import { notFound } from "next/navigation";
import { signDictionary } from "../../../client/sign-dictionary";
import Header from "../../../components/Header";
import SignVideo from "../../../components/SignVideo";
import StructuredData from "../../../components/StructuredData";
import { absoluteUrl, languageNames, signDescription, signMeaning } from "../../../lib/site";

function getSign(signId) {
  for (const [language, entries] of Object.entries(signDictionary)) {
    const entry = entries.find((item) => item.id === signId);
    if (entry) return { entry, language };
  }
  notFound();
}

function signTitle(entry, language) {
  const languageName = languageNames[language];
  if (entry.category === "Alphabet") return `Letter ${entry.word} in ${language.toUpperCase()} Fingerspelling`;
  if (language === "csl" && entry.translation) return `How to Sign "${entry.translation}" (${entry.word}) in ${languageName}`;
  return `How to Sign "${signMeaning(entry)}" in ${languageName}`;
}

export function generateStaticParams() {
  return Object.values(signDictionary).flatMap((entries) =>
    entries.map((entry) => ({ signId: entry.id }))
  );
}

export async function generateMetadata({ params }) {
  const { signId } = await params;
  const { entry, language } = getSign(signId);
  const title = `${signTitle(entry, language)} | Dexter Translate`;
  const description = signDescription(entry, language);
  const path = `/learn/${entry.id}`;
  const firstImage = entry.media.find((item) => item.type === "image");
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      ...(firstImage && { images: [{ url: firstImage.src, alt: `${signMeaning(entry)} sign` }] })
    }
  };
}

export default async function SignDetailPage({ params }) {
  const { signId } = await params;
  const { entry, language } = getSign(signId);
  const isCsl = language === "csl";
  const videos = entry.media.filter((item) => item.type === "video");
  const images = entry.media.filter((item) => item.type === "image");

  const languageName = languageNames[language];
  const dictionaryPath = `/learn?lang=${language}`;
  const pagePath = `/learn/${entry.id}`;

  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "LearningResource",
              name: signTitle(entry, language),
              description: signDescription(entry, language),
              url: absoluteUrl(pagePath),
              learningResourceType: videos.length > 0 ? "Video demonstration" : "Reference image",
              educationalUse: "Practice",
              teaches: `${languageName} sign for ${signMeaning(entry)}`,
              inLanguage: isCsl ? ["km", "en"] : "en",
              isAccessibleForFree: true,
              ...(images.length > 0 && { image: images.map((item) => absoluteUrl(item.src)) }),
              isPartOf: { "@type": "LearningResource", name: `SignDex ${language.toUpperCase()} Dictionary`, url: absoluteUrl(dictionaryPath) }
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Dexter", item: absoluteUrl("/") },
                { "@type": "ListItem", position: 2, name: `${language.toUpperCase()} dictionary`, item: absoluteUrl(dictionaryPath) },
                { "@type": "ListItem", position: 3, name: signMeaning(entry), item: absoluteUrl(pagePath) }
              ]
            }
          ]
        }}
      />
      <Header activePage="learn" />
      <main className="dex-main">
        <article className="sign-detail" aria-labelledby="sign-title">
          <a className="sign-detail-back" href={dictionaryPath}>
            <span aria-hidden="true">←</span> {language.toUpperCase()} dictionary
          </a>
          <h1 id="sign-title" lang={isCsl ? "km" : "en"}>{entry.word}</h1>
          {entry.translation && <p className="sign-detail-translation">{entry.translation}</p>}
          <p className="sign-detail-summary">{signDescription(entry, language)}</p>

          {isCsl && (
            <p className="sign-detail-summary" lang="km">
              រៀនភាសាសញ្ញាកម្ពុជា។ {videos.length ? "មើលវីដេអូ" : "មើលរូបភាព"} ហើយអនុវត្តសញ្ញាសម្រាប់ពាក្យ «{entry.word}»។
            </p>
          )}
          <ul className="sign-detail-grid" aria-label="Sign demonstrations">
            {videos.map((item, index) => (
              <li key={item.src}>
                <SignVideo
                  src={item.src}
                  signer={item.signer}
                  fallbackLabel={videos.length === 1 ? "sign video" : `sign video ${index + 1}`}
                  width={item.width}
                  height={item.height}
                  defer={index >= 3}
                />
              </li>
            ))}
            {images.map((item, index) => (
              <li className="sign-detail-card" key={item.src}>
                <img
                  className={`sign-detail-image${isCsl && videos.length > 0 ? " sign-detail-portrait" : ""}`}
                  src={item.src}
                  alt={`${entry.translation || entry.word} sign reference`}
                  loading={videos.length + index >= 3 ? "lazy" : undefined}
                />
              </li>
            ))}
          </ul>
          <p><a href={isCsl ? "/cambodian-sign-language" : "/asl-alphabet"}>
            {isCsl ? "Practice everyday Cambodian Sign Language" : "Practice the ASL alphabet"}
          </a></p>
        </article>
      </main>
    </>
  );
}
