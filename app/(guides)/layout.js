import Header from "../../components/Header";
import { guides } from "../../lib/guides";
import "./guides.css";

export default function GuideLayout({ children }) {
  return (
    <>
      <Header activePage="guide" />
      <main className="landing-main guide">
        <article>{children}</article>
        <nav aria-label="Dexter guides">
          {Object.entries(guides).map(([slug, guide]) => (
            <a key={slug} href={`/${slug}`}>{guide.title}</a>
          ))}
        </nav>
      </main>
    </>
  );
}
