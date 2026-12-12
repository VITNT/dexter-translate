import { guideMetadata } from "../../../lib/guides";
import { signDictionary } from "../../../client/sign-dictionary";

export const metadata = guideMetadata("asl-alphabet");

export default function AlphabetGuide() {
  return (
    <>
      <h1>The ASL alphabet from A to Z</h1>
      <p>Choose a letter to see its handshape up close. Watch the movement in J and Z as you practice the American Sign Language alphabet.</p>
      <div className="guide-alphabet">
        {signDictionary.asl.filter(entry => entry.category === "Alphabet").map(entry => (
          <a key={entry.id} href={`/learn/${entry.id}`}>
            <img src={entry.media[0].src} alt="" loading="lazy" />
            {entry.word}
          </a>
        ))}
      </div>
      <h2>Practice with your name</h2>
      <p>Find the first two letters of your name. Practice moving between them slowly, then add the next letter. Try again without looking at the chart and check the text in the <a href="/translate">camera translator</a>.</p>
      <p>For a movement exercise, compare <a href="/learn/asl-letter-i">I</a> with <a href="/learn/asl-letter-j">J</a>. Start with the same extended little finger and follow the path shown in the J animation.</p>
    </>
  );
}
