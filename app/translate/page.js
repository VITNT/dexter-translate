import Translator from "../../components/Translator";
import TranslatorRuntime from "../../components/TranslatorRuntime";

export const metadata = {
  title: "Translate signs",
  description: "Use your camera to turn ASL fingerspelling into text. ASL and CSL word recognition are in development.",
  robots: { index: false, follow: false }
};

export default function TranslatePage() {
  return (
    <>
      <Translator />
      <TranslatorRuntime />
    </>
  );
}
