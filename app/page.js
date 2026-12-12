import Header from "../components/Header";
import StructuredData from "../components/StructuredData";
import { signDictionary } from "../client/sign-dictionary";
import { absoluteUrl, siteDescription, siteName, siteTitle, siteUrl } from "../lib/site";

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
  H: "M43 59h17l-2-15c-1-11-8-18-19-20l-25-2c-5 0-6 4-4 7H7c-5 0-5 7 0 7l19 1-3 1c-4 2-2 8 2 7-2 3 0 7 4 7l10 1c3 0 4 3 4 6ZM10 29l23 2M25 45l9-1M26 37l5 1m14-6c-5-3-9-2-12 2l-3 5c-2 4 3 7 6 4l4-4",
  E: "M19 59h26c0-8 6-13 6-23 0-5-2-9-6-12V15c0-7-9-7-9 0v7-9c0-7-9-7-9 0v10-6c0-7-9-7-9 0v10-4c0-6-8-6-8 0v10c0 11 9 17 9 26ZM10 30c0 6 8 6 8 0v-3m0 1c0 7 9 7 9 0v-5m0 2c0 7 9 7 9 0v-3m9 2-15 5c-5 2-3 9 2 8l7-1",
  L: "M18 59h21c0-6 2-9 7-13l12-10c4-4 0-9-5-7l-15 7V9c0-7-9-7-9 0v21-4c0-6-8-6-8 0v8-4c0-6-8-6-8 0v8-3c0-6-8-6-8 0v3c0 9 13 13 13 21ZM5 37l3 5c3 5 10 1 7-4l-2-4m2 4c3 5 10 1 7-4l-1-2m1 2c3 5 10 1 7-4",
  O: "M17 59h22c0-10 10-15 10-27V19c0-3-2-5-5-5l-5-3c-2-1-4-1-7-1h-6c-4 0-6 2-8 6l-6 12c-5 11 5 19 5 31ZM44 14c1 6-4 7-7 6l-7-2c-2 0-4 1-6 3l-9 12m8-3 7-5 6 2c4 1 6-3 4-7m-1 7c-1 10-11 12-12 0"
};

const faqs = [
  {
    question: "What is Dexter?",
    answer:
      "Dexter is a web app that translates sign language through your camera. It recognizes American Sign Language (ASL) and Cambodian Sign Language (CSL), shows the result as English and Khmer text, can read it aloud, and includes SignDex, a visual dictionary for learning signs."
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
      "Cambodian Sign Language (CSL) is the sign language used by Deaf communities in Cambodia. Its vocabulary is separate from American Sign Language, so Dexter teaches and recognizes the two languages separately."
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
              screenshot: absoluteUrl("/opengraph-image"),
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
            <div className="landing-greeting" role="img" aria-label="Hello fingerspelled in ASL">
              {Array.from("HELLO", (letter, index) => (
                <span key={index}>
                  <svg viewBox="0 0 64 64" aria-hidden="true">
                    <path d={handOutlines[letter]} />
                  </svg>
                  {letter}
                </span>
              ))}
            </div>
            <h1>Turn signs into words.</h1>
            <p>Fingerspell in ASL in front of your camera. Dexter turns each letter into text as you sign.</p>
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
          <h2 id="how-title">A clearer way to connect</h2>
          <div className="landing-feature-grid">
            <article>
              <h3>Sign naturally</h3>
              <p>Use the camera already on your phone or computer. Dexter guides your timing as you sign.</p>
            </article>
            <article>
              <h3>Understand instantly</h3>
              <p>See recognized signs become clear English and Khmer, with context-aware interpretation.</p>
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
          <h2>Make every conversation count.</h2>
          <a className="landing-primary" href={primaryHref}>{primaryLabel}</a>
        </section>
      </main>
      <footer className="landing-footer">
        <a className="dex-logo dex-logo-link" href="/"><img className="dex-logo-light" src="/logo.png" alt="" width="48" height="48" /><img className="dex-logo-dark" src="/logo-dark.png" alt="" width="48" height="48" /><span className="dex-blue">Dexter</span></a>
        <p>Sign language translation and learning for more inclusive conversations.</p>
        <nav aria-label="Footer navigation"><a href="/translate">Translate</a><a href="/learn?lang=asl">Learn ASL</a><a href="/learn?lang=csl">Learn CSL</a></nav>
      </footer>
    </>
  );
}
