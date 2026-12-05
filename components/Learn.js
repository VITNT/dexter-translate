import Header from "./Header";

export default function Learn({ initialLanguage }) {
  const isCsl = initialLanguage === "csl";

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
            <section className="dictionary-section" id="signPreviews" aria-labelledby="signPreviewsHeading" hidden>
              <h2 id="signPreviewsHeading">{isCsl ? "Featured signs" : "ASL alphabet"}</h2>
              <div className="dictionary-previews" id="signPreviewGrid" />
            </section>
            <section className="dictionary-section" id="signWords" aria-labelledby="signWordsHeading" hidden>
              <h2 id="signWordsHeading">Words</h2>
              <ul className="dictionary-word-list" id="signWordList" role="list" />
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
