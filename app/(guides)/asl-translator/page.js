import { guideMetadata } from "../../../lib/guides";

export const metadata = guideMetadata("asl-translator");

export default function TranslatorGuide() {
  return (
    <>
      <h1>Free ASL fingerspelling translator</h1>
      <p>Spell a name or a word in American Sign Language with one hand. Dexter Translate uses your camera to turn the letters into text as you sign.</p>
      <a className="landing-primary" href="/translate">Open translator</a>
      <h2>Try spelling CAT</h2>
      <ol>
        <li>Choose <strong>ASL Spelling</strong>, select <strong>Start Camera</strong> and allow camera access in your browser.</li>
        <li>Make the handshape for <a href="/learn/asl-letter-c">C</a>. Keep your fingers and wrist in view until Dexter accepts the letter.</li>
        <li>Change to <a href="/learn/asl-letter-a">A</a>, then <a href="/learn/asl-letter-t">T</a>. Wait for each letter to appear in the text before moving on.</li>
      </ol>
      <h2>What if a letter looks wrong?</h2>
      <p>Compare your hand with the <a href="/asl-alphabet">ASL alphabet pictures</a>. Check which way your palm faces and where your thumb rests. If the guess keeps changing, move away from a bright window behind you and try again.</p>
      <h2>Can Dexter translate a conversation?</h2>
      <p>Dexter recognizes fingerspelled letters. Whole-word recognition for ASL and Cambodian Sign Language is still in development. For a word like <a href="/learn/asl-hello">hello</a>, SignDex shows the sign in a video.</p>
    </>
  );
}
