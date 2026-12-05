import Header from "../components/Header";
import StructuredData from "../components/StructuredData";
import { getSession } from "../lib/auth";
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

export default async function HomePage() {
  const session = await getSession();
  const primaryHref = "/translate";
  const primaryLabel = session ? "Open translator" : "Try the translator";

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
          <div className="landing-hero-copy">
            <div className="landing-eyebrow"><span /> Communication without barriers</div>
            <h1>Turn signs into words, <em>in real time.</em></h1>
            <p className="landing-lede">
              Dexter recognizes American and Cambodian Sign Language through your camera,
              then helps you understand, speak, and learn the result.
            </p>
            <div className="landing-actions">
              <a className="landing-primary" href={primaryHref}>{primaryLabel}</a>
            </div>
            <div className="landing-trust">
              <span><b>Browser-first</b> recognition</span>
              <span><b>ASL + CSL</b> support</span>
              <span><b>No account</b> required</span>
            </div>
          </div>

          <div className="landing-demo" aria-label="Preview of Dexter sign translation">
            <div className="landing-demo-top">
              <span className="landing-live-dot" /> Product demo
              <span className="landing-demo-language">Dexter</span>
            </div>
            <div className="landing-camera">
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
          </div>
        </section>

        <section className="landing-feature-strip" aria-labelledby="how-title">
          <div className="landing-section-heading">
            <span>Simple by design</span>
            <h2 id="how-title">A clearer way to connect</h2>
          </div>
          <div className="landing-feature-grid">
            <article>
              <div className="feature-number">01</div>
              <h3>Sign naturally</h3>
              <p>Use the camera already on your phone or computer. Dexter guides your timing as you sign.</p>
            </article>
            <article>
              <div className="feature-number">02</div>
              <h3>Understand instantly</h3>
              <p>See recognized signs become clear English and Khmer, with context-aware interpretation.</p>
            </article>
            <article>
              <div className="feature-number">03</div>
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
          <div>
            <span>Ready when you are</span>
            <h2>Make every conversation count.</h2>
          </div>
          <a href={primaryHref}>{primaryLabel} <span aria-hidden="true">→</span></a>
        </section>
      </main>
      <footer className="landing-footer">
        <a className="dex-logo dex-logo-link" href="/"><img src="/logo.png" alt="" width="48" height="48" /><span className="dex-blue">Dexter</span></a>
        <p>Sign language translation and learning for more inclusive conversations.</p>
        <nav aria-label="Footer navigation"><a href="/translate">Translate</a><a href="/learn?lang=asl">Learn ASL</a><a href="/learn?lang=csl">Learn CSL</a></nav>
      </footer>
    </>
  );
}
