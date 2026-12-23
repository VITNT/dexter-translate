"use client";

import { useEffect, useState } from "react";
import { signSequence } from "../client/sign-sequence";
import OptionPicker from "./OptionPicker";

function SequencePlayer({ steps }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const done = index === steps.length;
  const { label, input, media } = steps[done ? index - 1 : index];

  function jump(next) {
    setFailed(false);
    setPaused(false);
    setLoaded(false);
    setIndex(next);
  }

  useEffect(() => {
    if (!loaded || paused || done || failed) return;
    const timer = setTimeout(() => jump(index + 1), 1300);
    return () => clearTimeout(timer);
  }, [loaded, paused, done, failed, index]);

  return (
    <>
      <div className="dex-box-header" role="status">
        <strong>{done ? "Sequence complete" : `Sign ${index + 1} of ${steps.length}`}</strong>
        {index > 0 && !done && <button className="sequence-link" onClick={() => jump(0)}>Replay all</button>}
      </div>
      <div className="sign-stage">
        {failed ? (
          <div role="alert">
            <p>Couldn’t load the sign for “{input}”.</p>
            <button className="sequence-link" onClick={() => jump(index)}>Retry</button>
            <button className="sequence-link" onClick={() => jump(index + 1)}>Skip</button>
          </div>
        ) : done ? (
          <button className="dex-btn-primary" onClick={() => jump(0)}>Play again</button>
        ) : media.type === "video" ? (
          <video key={index} src={media.src} aria-label={label} autoPlay muted playsInline controls
            onEnded={() => jump(index + 1)} onError={() => setFailed(true)} />
        ) : (
          <>
            <img key={index} src={media.src} alt={`ASL letter ${label}`}
              onLoad={() => setLoaded(true)} onError={() => setFailed(true)} />
            <button className="sequence-link" onClick={() => setPaused(!paused)}>
              {paused ? "Resume" : "Pause"}
            </button>
          </>
        )}
        {!done && <strong aria-live="polite">{label} {input.toLowerCase() !== label.toLowerCase() && `· ${input}`}</strong>}
      </div>
      <div className="sign-queue" aria-label="Sign sequence">
        {steps.map((step, i) => (
          <button key={i} aria-current={i === index ? "step" : undefined}
            disabled={i === index} onClick={() => jump(i)}>
            {step.media.type === "image" ? step.label : step.input}
          </button>
        ))}
      </div>
    </>
  );
}

const languages = { csl: "Cambodian (CSL)", asl: "American (ASL)" };

export default function TextToSigns() {
  const [language, setLanguage] = useState("csl");
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const example = language === "csl" ? "Hello, how are you? Thank you!" : "Hello, book";
  function translate(value) {
    setText(value);
    setResult(previous => ({ ...signSequence(value, language), run: (previous?.run ?? 0) + 1 }));
  }

  return (
    <main className="dex-main text-signs">
      <div className="dex-card-container">
        <form className="dex-box" onSubmit={event => { event.preventDefault(); translate(text); }}>
          <div className="dex-box-header">
            <h1>Text to signs</h1>
            <OptionPicker label="Sign language" options={languages} value={language} onChange={code => {
              setLanguage(code);
              setResult(null);
            }} />
          </div>
          <div className="sign-input">
            <label htmlFor="sign-text">{language === "csl" ? "English or Khmer" : "English"}</label>
            <input id="sign-text" placeholder="Type a word or phrase" maxLength={250} value={text}
              onChange={event => { setText(event.target.value); setResult(null); }} />
            <button className="dex-btn-primary" disabled={!text.trim()}>Play signs</button>
            <p>Try <button type="button" className="sequence-link" onClick={() => translate(example)}>{example}</button></p>
            <p>{language === "csl" ? "Separate Khmer words with spaces." : "Words without a recording are fingerspelled using alphabet images."}
              {" "}<a href={`/learn?lang=${language}`}>Browse SignDex</a>
            </p>
            {result?.missing.length > 0 && <p role="status">No recording for {result.missing.join(", ")}.</p>}
          </div>
        </form>
        <section className="dex-box" aria-label="Sign playback">
          {result?.steps.length ? <SequencePlayer key={result.run} steps={result.steps} /> : (
            <div className="sign-stage" role="status">
              <strong>{result ? "No matching signs" : "Sign videos"}</strong>
              {result ? "Try the example or choose words from SignDex." : "Matching recordings play in the order you type."}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
