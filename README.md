# Replicating Robot Face Design Guidelines — Paper Website

Interactive companion website for the Peerbots robot face replication study, built from [`PEERbots/paper-website-template`](https://github.com/PEERbots/paper-website-template) using `@peerbots/core/papers` and `@peerbots/core/charts`.

## Local Development

```bash
npm install
npm run dev
```

During initial vetting, `@peerbots/core` is pinned to the `feat/papers-and-charts` Git branch (`github:PEERbots/peerbots-core#feat/papers-and-charts`). Run `npm update @peerbots/core` whenever new commits land on that branch.

## Dropping in Final Study Data

All condition IDs (`BaseConditionId`), scale keys (`ScaleId`), and job roles (`JobRoleId`) are aligned 1:1 with `exp-vizij-design-guidelines/src/config/conditionConfig.ts`, `surveyConfig.ts`, and `analysis/build_report.py`.

To switch from the preview dataset to final paper numbers:
1. Replace the placeholder generator in `src/data/studyResults.ts` with your precomputed JSON export conforming to `PaperDataset` (setting `meta.isPlaceholderData = false`).
2. Update final author list, venue badge, PDF link, and BibTeX in `src/paper.config.ts` and `index.html`.