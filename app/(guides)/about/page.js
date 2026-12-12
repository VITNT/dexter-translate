import { guideMetadata } from "../../../lib/guides";
import { signDictionary } from "../../../client/sign-dictionary";

export const metadata = guideMetadata("about");

export default function About() {
  return (
    <>
      <h1>About Dexter Translate</h1>
      <p>Dexter Translate is a free browser app for reading American Sign Language (ASL) fingerspelling with a camera and learning signs from a visual dictionary. You can use both tools without an account.</p>
      <h2>What can the camera read?</h2>
      <p>The <a href="/asl-translator">ASL translator</a> recognizes fingerspelled letters. For example, you can spell B, O, O, K and check the text on screen. Recognizing the single <a href="/learn/asl-book">ASL sign for “book”</a> is a different task.</p>
      <p>Recognition of whole ASL and Cambodian Sign Language words is still in development. Dexter can make mistakes and cannot interpret a signed conversation.</p>
      <h2>What’s in SignDex?</h2>
      <p>The <a href="/learn?lang=asl">ASL dictionary</a> includes the alphabet and word demonstrations. The <a href="/learn?lang=csl">Cambodian Sign Language dictionary</a> includes {signDictionary.csl.length} entries with Khmer and English labels. You can browse both without using your camera.</p>
    </>
  );
}
