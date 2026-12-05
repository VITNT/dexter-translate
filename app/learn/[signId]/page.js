import { notFound } from "next/navigation";
import { signDictionary } from "../../../client/sign-dictionary";
import Header from "../../../components/Header";
import SignVideo from "../../../components/SignVideo";

function getSign(signId) {
  for (const [language, entries] of Object.entries(signDictionary)) {
    const entry = entries.find((item) => item.id === signId);
    if (entry) return { entry, language };
  }
  notFound();
}

export async function generateMetadata({ params }) {
  const { signId } = await params;
  const { entry, language } = getSign(signId);
  return {
    title: { absolute: `${entry.word} | SignDex ${language.toUpperCase()}` },
    alternates: { canonical: `/learn/${entry.id}` }
  };
}

export default async function SignDetailPage({ params }) {
  const { signId } = await params;
  const { entry, language } = getSign(signId);
  const isCsl = language === "csl";
  const videos = entry.media.filter((item) => item.type === "video");
  const images = entry.media.filter((item) => item.type === "image");

  return (
    <>
      <Header activePage="learn" />
      <main className="dex-main">
        <article className="sign-detail" aria-labelledby="sign-title">
          <a className="sign-detail-back" href={`/learn?lang=${language}`}>
            <span aria-hidden="true">←</span> {language.toUpperCase()} dictionary
          </a>
          <h1 id="sign-title" lang={isCsl ? "km" : "en"}>{entry.word}</h1>
          {entry.translation && <p className="sign-detail-translation">{entry.translation}</p>}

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
        </article>
      </main>
    </>
  );
}
