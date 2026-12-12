import { guideMetadata } from "../../../lib/guides";
import { signDictionary } from "../../../client/sign-dictionary";

export const metadata = guideMetadata("cambodian-sign-language");

function PracticeList({ ids }) {
  return (
    <ul>
      {ids.map(id => {
        const entry = signDictionary.csl.find(sign => sign.id === id);
        return <li key={id}><a href={`/learn/${id}`}><span lang="km">{entry.word}</span> — {entry.translation}</a></li>;
      })}
    </ul>
  );
}

export default function CambodianGuide() {
  return (
    <>
      <h1>Learn Cambodian Sign Language</h1>
      <p>Cambodian Sign Language (CSL) is used by Deaf communities in Cambodia. Choose a Khmer or English phrase below to watch a signer demonstrate it.</p>
      <p lang="km">រៀនភាសាសញ្ញាកម្ពុជា។ ជ្រើសរើសពាក្យខាងក្រោម ដើម្បីមើលវីដេអូ ហើយអនុវត្តតាម។</p>
      <h2>Start with a greeting</h2>
      <PracticeList ids={["csl-17", "csl-18", "csl-4"]} />
      <p>Watch once for the signer’s hands and again for their facial expression. Pause the video, try the sign yourself and replay it to check the movement.</p>
      <h2>Ask about a time or place</h2>
      <PracticeList ids={["csl-40", "csl-41", "csl-42"]} />
      <p>Compare “What time?” with “When?” Look for differences in hand position and movement. Then open Flashcard Mode in SignDex and try to recall each sign before checking the answer.</p>
      <a className="landing-primary" href="/learn?lang=csl">Browse the CSL dictionary</a>
    </>
  );
}
