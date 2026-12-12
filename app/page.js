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
          <h1>
            Turn signs into words in real time.
            <span>American and Cambodian Sign Language.</span>
          </h1>
          <div className="landing-actions">
            <a className="landing-primary" href={primaryHref}>{primaryLabel}</a>
            <a className="landing-secondary" href="/learn?lang=asl">Browse SignDex</a>
          </div>

          <div className="landing-demo">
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
