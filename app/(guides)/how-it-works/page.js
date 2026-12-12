import { guideMetadata } from "../../../lib/guides";

export const metadata = guideMetadata("how-it-works");

export default function HowItWorks() {
  return (
    <>
      <h1>How Dexter recognizes ASL letters</h1>
      <p>In ASL Spelling mode, Dexter tracks points on your hand in the camera image and compares the shape with letters in the ASL alphabet.</p>
      <h2>Why does the top guess change?</h2>
      <p>As your fingers move between letters, the camera sees several shapes along the way. Dexter compares predictions across recent frames. The top guess can change as more frames arrive.</p>
      <h2>When does a letter appear in the text?</h2>
      <p>For a stationary letter, keep the shape steady while the hold indicator fills. If the prediction changes, the indicator can drop. Once Dexter accepts the letter, it waits for you to release or change the shape.</p>
      <h2>How do I repeat a letter?</h2>
      <p>Try the two Ls in HELLO. After the first <a href="/learn/asl-letter-l">L</a> appears, relax your hand briefly, then form the L again. This pause helps the camera distinguish two entries from one long hold.</p>
      <p>For letters that move, follow the demonstrations for <a href="/learn/asl-letter-j">J</a> and <a href="/learn/asl-letter-z">Z</a>. Keep the entire movement in view.</p>
      <a className="landing-primary" href="/asl-translator">Try a guided practice word</a>
    </>
  );
}
