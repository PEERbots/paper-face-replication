import { MDXProvider } from "@mdx-js/react";
import {
  BibTeXCitation,
  PaperHeader,
  PaperLayout,
} from "@peerbots/core/papers";
import { PaperExplorerProvider } from "./context/PaperExplorerContext";
import PaperContent from "./content/paper.mdx";
import { PAPER_CONFIG } from "./paper.config";

export default function App() {
  return (
    <PaperExplorerProvider>
      <PaperLayout
        sections={PAPER_CONFIG.sections}
        header={
          <PaperHeader
            venue={PAPER_CONFIG.venue}
            title={PAPER_CONFIG.title}
            subtitle={PAPER_CONFIG.subtitle}
            authors={PAPER_CONFIG.authors}
            affiliations={PAPER_CONFIG.affiliations}
            links={PAPER_CONFIG.links}
            backLink={{
              label: "All Peerbots Publications",
              href: "https://peerbots.org/research/publications",
            }}
          />
        }
        footer={<span>{PAPER_CONFIG.footerNote}</span>}
      >
        <article className="paper-prose">
          <MDXProvider>
            <PaperContent />
          </MDXProvider>
        </article>

        <BibTeXCitation bibtex={PAPER_CONFIG.bibtex} />
      </PaperLayout>
    </PaperExplorerProvider>
  );
}
