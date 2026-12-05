import { featuredCslSigns, signDictionary } from "../client/sign-dictionary";
import Header from "./Header";

// Server-rendered first view of the browse list. client/learn.js replaces it with
// the same markup once it loads, so crawlers and no-JS readers still get every sign link.
function SignName({ entry, lang, showTranslation = true }) {
  return (
    <>
      <span className="dict-word" lang={lang}>{entry.word}</span>
      {showTranslation && entry.translation && <span className="dict-translation">{entry.translation}</span>}
    </>
  );
}

export default function Learn({ initialLanguage }) {
  const isCsl = initialLanguage === "csl";
  const wordLang = isCsl ? "km" : "en";
  const entries = signDictionary[initialLanguage];
  const isPreview = (entry) => (isCsl ? featuredCslSigns.has(entry.id) : entry.category === "Alphabet");
  const previews = entries.filter(isPreview);
  const rows = entries.filter((entry) => !isPreview(entry));

  return (
    <>
      <Header activePage="learn" />
      <main className="dex-main">
        <div className="dictionary-container">
          <div className="dictionary-header">
            <div className="dictionary-heading">
              <div className="dictionary-title-row">
                <h1 className="dictionary-title">SignDex</h1>
                <div
                  className="dictionary-language-indicator"
                  id="languageIndicator"
                  role="status"
                  aria-live="polite"
                >
                  <span id="activeLanguageCode">{isCsl ? "CSL" : "ASL"}</span>
                </div>
              </div>
              <label className="flashcard-switch-wrapper">
                <span className="custom-switch">
                  <input type="checkbox" id="flashcardToggle" />
                  <span className="slider" />
                </span>
                Flashcard Mode
              </label>
            </div>
            <div className="dictionary-tabs">
              <button
                className={`dict-tab${isCsl ? "" : " active"}`}
                id="tab-asl"
                aria-pressed={isCsl ? "false" : "true"}
              >
                ASL
              </button>
              <button
                className={`dict-tab${isCsl ? " active" : ""}`}
                id="tab-csl"
                aria-pressed={isCsl ? "true" : "false"}
              >
                CSL
              </button>
            </div>
          </div>

          <div className="dictionary-search-wrapper">
            <label className="dictionary-search" htmlFor="signSearch">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="m20.4 19-4.7-4.7a7 7 0 1 0-1.4 1.4l4.7 4.7a1 1 0 0 0 1.4-1.4ZM5 10a5 5 0 1 1 10 0 5 5 0 0 1-10 0Z" />
              </svg>
              <input
                id="signSearch"
                name="sign-search"
                type="search"
                placeholder={`Search ${isCsl ? "CSL" : "ASL"} signs`}
                aria-label={`Search ${isCsl ? "CSL" : "ASL"} signs`}
                autoComplete="off"
              />
            </label>
            <label className="dictionary-category-label" htmlFor="categoryFilter">
              <span className="sr-only">Filter by category</span>
              <select id="categoryFilter" name="sign-category" aria-label="Filter signs by category">
                <option value="all">All categories</option>
              </select>
            </label>
            <p className="dictionary-search-status" id="searchResultsStatus" role="status" aria-live="polite" />
          </div>

          <div className="dictionary-results" id="dictionaryResults">
            <section className="dictionary-section" id="signPreviews" aria-labelledby="signPreviewsHeading" hidden={previews.length === 0}>
              <h2 id="signPreviewsHeading">{isCsl ? "Featured signs" : "ASL alphabet"}</h2>
              <div className={`dictionary-previews${isCsl ? "" : " dictionary-alphabet"}`} id="signPreviewGrid">
                {previews.map((entry) => (
                  <a className="dict-sign-link dict-preview-link" href={`/learn/${encodeURIComponent(entry.id)}`} key={entry.id}>
                    <article className="dict-card">
                      <div className="dict-media"><div className="dict-media-frame loading" /></div>
                      <div className="dict-label"><SignName entry={entry} lang={wordLang} showTranslation={isCsl} /></div>
                    </article>
                  </a>
                ))}
              </div>
            </section>
            <section className="dictionary-section" id="signWords" aria-labelledby="signWordsHeading" hidden={rows.length === 0}>
              <h2 id="signWordsHeading">Words</h2>
              <ul className="dictionary-word-list" id="signWordList" role="list">
                {rows.map((entry) => (
                  <li key={entry.id}>
                    <a className="dict-sign-link dict-word-link" href={`/learn/${encodeURIComponent(entry.id)}`}>
                      <span className="dict-word-name"><SignName entry={entry} lang={wordLang} /></span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
            <details className="dict-reference-chart" id="signReferenceChart" hidden>
              <summary>CSL reference chart</summary>
              <img src="/images/csl/csl-reference-chart.png" alt="CSL reference chart" loading="lazy" />
            </details>
          </div>
          <div className="dictionary-grid flashcard-active" id="dictGrid" hidden />
          <div className="dictionary-empty-state" id="dictionaryEmptyState" hidden>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="m20.4 19-4.7-4.7a7 7 0 1 0-1.4 1.4l4.7 4.7a1 1 0 0 0 1.4-1.4ZM5 10a5 5 0 1 1 10 0 5 5 0 0 1-10 0Z" />
            </svg>
            <p>No signs match your search.</p>
          </div>
        </div>
      </main>
    </>
  );
}
