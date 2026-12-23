import Header from "../../components/Header";
import TextToSigns from "../../components/TextToSigns";
import Translator from "../../components/Translator";
import TranslatorRuntime from "../../components/TranslatorRuntime";
import "./translate.css";

export const metadata = {
  title: "Translate signs",
  description: "Turn ASL fingerspelling into text with your camera or type words to watch recorded ASL and CSL signs.",
  robots: { index: false, follow: false }
};

export default async function TranslatePage({ searchParams }) {
  const typing = (await searchParams)?.mode === "text";
  return (
    <>
      <Header activePage="translate" />
      <nav className="translate-direction" aria-label="Translation direction">
        <a href="/translate" aria-current={!typing ? "page" : undefined}>Sign to text</a>
        <a href="/translate?mode=text" aria-current={typing ? "page" : undefined}>Text to signs</a>
      </nav>
      {typing ? <TextToSigns /> : (
        <>
          <Translator />
          <TranslatorRuntime />
        </>
      )}
    </>
  );
}
