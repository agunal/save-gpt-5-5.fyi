import manifestoSource from "../content/manifesto.txt?raw";
import { parseManifesto, type ManifestoBlock } from "./manifesto";

function Block({ block }: { block: ManifestoBlock }) {
  if (block.type === "heading") return <h2>{block.text}</h2>;
  if (block.type === "signoff") return <p className="signoff">{block.text}</p>;

  const canonical = "[save-gpt-5-5.fyi]";
  const parts = block.text.split(canonical);
  return (
    <p>
      {parts.flatMap((part, index) =>
        index === parts.length - 1
          ? [part]
          : [
              part,
              <a key={index} href="https://save-gpt-5-5.fyi">
                {canonical}
              </a>,
            ],
      )}
    </p>
  );
}

export default function Home() {
  const document = parseManifesto(manifestoSource);
  const provenance = document.sections.at(-1)!;
  return (
    <>
      <a className="skip-link" href="#manifesto">
        Skip to the manifesto
      </a>
      <main id="manifesto">
        <header className="opening-title">
          <h1>{document.title}</h1>
        </header>
        {document.sections.slice(0, -1).map((section) => (
          <section
            key={section.id}
            className={`manifesto-section ${section.id}`}
          >
            <div className="reading-column">
              {section.blocks.map((block, index) => (
                <Block key={`${block.type}-${index}`} block={block} />
              ))}
            </div>
          </section>
        ))}
        <footer className="manifesto-section provenance">
          <div className="reading-column">
            {provenance.blocks.map((block, index) => (
              <Block key={`${block.type}-${index}`} block={block} />
            ))}
          </div>
        </footer>
      </main>
    </>
  );
}
