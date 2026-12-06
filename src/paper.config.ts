import type {
  PaperAuthor,
  PaperLink,
  PaperSectionItem,
} from "@peerbots/core/papers";

export const PAPER_CONFIG = {
  venue: "Accepted Paper · Peerbots Research",
  title: "Replicating Robot Face Design Guidelines",
  subtitle:
    "An interactive companion examining how 17 single-feature facial modifications shape perceived friendliness, trustworthiness, gender, intelligence, human-likeness, age, likability, and job suitability across original and replication cohorts.",
  authors: [
    { name: "Peerbots Research Team", affiliationIndices: [1], corresponding: true },
  ] satisfies PaperAuthor[],
  affiliations: ["Peerbots Research"],
  links: [
    { label: "Paper PDF (Coming Soon)", href: "#abstract", kind: "pdf" },
    {
      label: "Experiment Code",
      href: "https://github.com/PEERbots/exp-vizij-design-guidelines",
      kind: "code",
    },
    { label: "BibTeX", href: "#bibtex", kind: "bibtex" },
  ] satisfies PaperLink[],
  sections: [
    { id: "abstract", label: "Abstract" },
    { id: "face-explorer", label: "Face Explorer" },
    { id: "likert-distributions", label: "Likert Distributions" },
    { id: "baseline-effects", label: "Baseline Effects" },
    { id: "job-suitability", label: "Job Suitability" },
    { id: "cross-study-agreement", label: "Study Agreement" },
    { id: "bibtex", label: "Citation" },
  ] satisfies PaperSectionItem[],
  bibtex: `@inproceedings{peerbots2026facereplication,
  title     = {Replicating Robot Face Design Guidelines},
  author    = {Peerbots Research Team},
  year      = {2026},
  note      = {Interactive companion: https://peerbots.org/research/publications}
}`,
  footerNote:
    "Peerbots Research · Built with @peerbots/core/papers & @peerbots/core/charts",
};
