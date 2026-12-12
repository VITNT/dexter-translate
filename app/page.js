import Header from "../components/Header";
import StructuredData from "../components/StructuredData";
import { signDictionary } from "../client/sign-dictionary";
import { absoluteUrl, siteDescription, siteName, siteTitle, siteUrl, socialLinks } from "../lib/site";

export const metadata = {
  title: {
    absolute: siteTitle
  },
  description: siteDescription,
  alternates: {
    canonical: "/"
  }
};

const aslLetterCount = signDictionary.asl.filter((entry) => entry.category === "Alphabet").length;
const aslWordCount = signDictionary.asl.length - aslLetterCount;
const cslSignCount = signDictionary.csl.length;

const handOutlines = {
  D: "M21 59h25c-2-10 6-16 3-25l-4-8-2-19c-1-6-9-5-9 1l1 21-3-9c-2-6-10-4-9 1l1 4c-3-5-10-2-8 4-4-2-8 1-7 6l3 9c2 6 8 9 9 15ZM10 32l4 5c3 3 8 0 6-4l-4-4m4 4 2 2c4 4 9 0 6-5l-4-5m4 5c2 3 5 3 7-1m10 7-10-6c-5-2-8 5-3 8l6 4",
  E: "M19 59h26c0-8 6-13 6-23 0-5-2-9-6-12V15c0-7-9-7-9 0v7-9c0-7-9-7-9 0v10-6c0-7-9-7-9 0v10-4c0-6-8-6-8 0v10c0 11 9 17 9 26ZM10 30c0 6 8 6 8 0v-3m0 1c0 7 9 7 9 0v-5m0 2c0 7 9 7 9 0v-3m9 2-15 5c-5 2-3 9 2 8l7-1",
  X: "M19 59h24c-1-9 8-15 8-26 0-5-2-9-9-10v-8l5-1c6-1 4-9-1-9l-8 1c-4 1-6 3-6 7v6c-4-2-9 0-10 5-4-1-7 1-7 5-4 0-7 4-5 9 2 8 10 13 9 21ZM32 19l5 7M22 24l5 3 6 11c3 5 10 2 8-4M15 29l5 3 5 9c3 5 10 1 7-5M11 36l5 1 3 5c2 3 5 2 6-1M42 23l-5 1c-5 1-4 8 1 9l6 1",
  T: "M18 59h26c-1-10 8-17 7-28l-2-6 4-10c2-6-5-9-9-5l-1 2V7c0-6-7-5-9 0-6-2-10 3-9 10-5-4-11 1-10 6-5-1-8 5-7 12 1 9 10 15 10 24ZM34 7c4 2 4 8 4 16l1 5c1 6-7 8-9 2l-5-13m18-5-5 11m11 2-2 3c-2 5-9 3-8-2M15 23l6 12c2 5 10 3 8-3l-1-6M9 28l5 6c2 2 5 2 6-1",
  R: "M19 59h25c0-10 7-15 6-25l-6-14-1-12c0-6-7-6-8-1l-1 5-2-2c-4-4-10 0-7 5l4 7-1 6c-2-6-10-5-10 1-4-3-10 1-8 7l3 9c2 5 6 7 6 14ZM34 12l10 15m-15-5 5 8M18 29l4 8c3 5 10 2 8-3l-2-6M11 37l4 5c3 3 8 0 7-5m24-7-12-1c-6 0-6 8-1 9l7 1"
};

const faqs = [
  {
    question: "What is Dexter Translate?",
    answer:
      "Dexter Translate is a free web app that turns American Sign Language (ASL) fingerspelling into text using your camera. You can listen to the result or practice ASL and Cambodian Sign Language (CSL) with the SignDex dictionary."
  },
  {
    question: "Which sign languages does Dexter support?",
    answer: `Dexter recognizes all ${aslLetterCount} letters of the ASL fingerspelling alphabet in real time. Recognition of whole ASL words and Cambodian Sign Language words is in development. SignDex covers the ASL alphabet, ${aslWordCount} ASL words, and ${cslSignCount} Cambodian Sign Language signs.`
  },
  {
    question: "Do I need to install an app or create an account?",
    answer:
      "No. Dexter runs in a modern web browser on a phone or computer with a camera. An account is optional, and the translator stays open to everyone."
  },
  {
    question: "What is Cambodian Sign Language?",
    answer:
      "Cambodian Sign Language (CSL) is the sign language used by Deaf communities in Cambodia. It has its own vocabulary. In SignDex you can look up a Khmer or English word and see the corresponding CSL sign."
  },
  {
    question: "How can I learn sign language with Dexter?",
    answer:
      "Open SignDex, choose ASL or CSL, and search for a word or browse by category. Each sign has its own page with a video or picture demonstration, and Flashcard Mode helps you practice."
  }
];

export default function HomePage() {
  const primaryHref = "/translate";
  const primaryLabel = "Open translator";

  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebApplication",
              name: siteName,
              url: siteUrl.toString(),
              description: siteDescription,
              applicationCategory: "EducationalApplication",
              operatingSystem: "Any modern web browser",
              browserRequirements: "Requires a camera and a modern web browser",
              inLanguage: ["en", "km"],
              isAccessibleForFree: true,
              featureList: [
                "Real-time ASL fingerspelling recognition",
                "Cambodian Sign Language word recognition (in development)",
                "English and Khmer text output",
                "Text-to-speech",
                "ASL and CSL visual sign dictionary"
              ],
              publisher: { "@id": absoluteUrl("/#organization") }
            },
            {
              "@type": "FAQPage",
              mainEntity: faqs.map(({ question, answer }) => ({
                "@type": "Question",
                name: question,
                acceptedAnswer: { "@type": "Answer", text: answer }
              }))
            }
          ]
        }}
      />
      <Header activePage="home" />
      <main className="landing-main">
        <section className="landing-hero">
          <div className="landing-intro">
            <div className="landing-greeting" role="img" aria-label="Dexter fingerspelled in ASL">
              {Array.from("DEXTER", (letter, index) => (
                <span key={index}>
                  <svg viewBox="0 0 64 64" aria-hidden="true">
                    <path d={handOutlines[letter]} />
                  </svg>
                  {letter}
                </span>
              ))}
            </div>
            <h1>Translate ASL and CSL.</h1>
            <p>Dexter Translate turns each letter into text in real time using your camera. It’s free to use, with no account required.</p>
            <div className="landing-actions">
              <a className="landing-primary" href={primaryHref}>
                <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="2" y="6" width="14" height="12" rx="3" /><path d="m16 10 6-3v10l-6-3" /></svg>
                {primaryLabel}
              </a>
              {["asl", "csl"].map((language) => (
                <a key={language} href={`/learn?lang=${language}`}>
                  <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14" /></svg>
                  {language.toUpperCase()} dictionary
                </a>
              ))}
            </div>
          </div>

          <div className="landing-showcase">
            <div className="landing-demo">
              <h2>See Dexter in action</h2>
              <video
                className="landing-demo-video"
                autoPlay
                loop
                muted
                playsInline
                controls
                preload="metadata"
                aria-label="Demo of Dexter sign translation"
              >
                <source src="/videos/landing-demo.mp4" type="video/mp4" />
                Your browser does not support embedded video.
              </video>
            </div>
            <a className="landing-alphabet" href="/learn?lang=asl">
              <h2>Learn the ASL alphabet <span aria-hidden="true">↗</span></h2>
              <div aria-hidden="true">
                {["A", "B", "C"].map((letter) => (
                  <span key={letter}>
                    {letter}
                    <img src={`/images/asl/${letter.toLowerCase()}.png`} alt="" />
                  </span>
                ))}
              </div>
            </a>
          </div>
        </section>

        <section className="landing-features" aria-labelledby="how-title">
          <h2 id="how-title">How Dexter Translate works</h2>
          <div className="landing-feature-grid">
            <article>
              <h3>Fingerspell a word</h3>
              <p>Choose ASL Spelling and keep your hand in view. Follow the camera prompts for each letter.</p>
            </article>
            <article>
              <h3>Check the text</h3>
              <p>Review the letters as they appear, then use the speaker button to hear the result.</p>
            </article>
            <article>
              <h3>Build confidence</h3>
              <p>Practice with visual dictionaries and flashcards for both ASL and Cambodian Sign Language.</p>
            </article>
          </div>
        </section>

        <section className="landing-faq" aria-labelledby="faq-title">
          <h2 id="faq-title">Frequently asked questions</h2>
          <div className="landing-faq-list">
            {faqs.map(({ question, answer }) => (
              <article key={question}>
                <h3>{question}</h3>
                <p>{answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="landing-cta-band">
          <h2>Try fingerspelling your name.</h2>
          <a className="landing-primary" href={primaryHref}>{primaryLabel}</a>
        </section>
      </main>
      <footer className="landing-footer">
        <a className="dex-logo dex-logo-link" href="/"><img className="dex-logo-light" src="/logo.png" alt="" width="48" height="48" /><img className="dex-logo-dark" src="/logo-dark.png" alt="" width="48" height="48" /><span className="dex-blue">Dexter</span></a>
        <p>Dexter Translate</p>
        <nav aria-label="Footer navigation"><a href="/asl-translator">ASL translator</a><a href="/asl-alphabet">ASL alphabet</a><a href="/cambodian-sign-language">Learn CSL</a><a href="/how-it-works">How it works</a><a href="/about">About</a>{socialLinks.map((link) => <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer me">{link.name}</a>)}</nav>
      </footer>
    </>
  );
}
