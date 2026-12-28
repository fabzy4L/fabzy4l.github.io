# fabzy4l.github.io

Personal site for **Fabian Alvarez-Primo, PhD**: a link-in-bio root page, a `/work/` portfolio hub,
and a project page for each piece of work. Hand-written HTML/CSS/JS, no build step, no dependencies.
Served by GitHub Pages at https://fabzy4l.github.io.

Updated: 2026-12-26

---

## Layout

```
/
├── index.html              ← link-in-bio landing page (link cards)
├── work/index.html         ← portfolio hub: 5 sections, one card per project
├── cv.html                 ← academic CV page
├── briefing.html           ← redirect to blkphxlabs.com/briefing/
├── labops-ai-thesis.html   ← redirect to blkphxlabs.com
├── assets/                 ← favicon, apple-touch-icon, og image, Silkscreen woff2
├── Alvarez-Primo_Academic_CV.pdf / .docx
└── <project>/index.html    ← one folder per project page, with its own images
```

Project folders, grouped as the `/work/` sections group them:

| Folder | What it is |
|---|---|
| `reentry/` | Belly-first reentry heating, 3-DOF trajectory, TPS and 304L metallurgy explorer |
| `biomaterials/` | Hydrogel mechanics, bioink flow, SEM micrographs, O₂ transport, six physics models |
| `bioprint/` | DICOM-to-scaffold pipeline, TPMS surfaces, AM and mechanical testing record |
| `fea-thermo/` | 2D heat conduction, regular-solution phase diagrams, Rosenthal melt pool |
| `martensite/` | Hybrid PTMC/Ghosh–Olson Ms predictor, split conformal UQ, Mahalanobis novelty router |
| `bioprinter/` | Syringe-pump kinematics and Marlin G-code generator (hardware on hold) |
| `nand-cpu/` | NAND gate synthesis, 16-bit Hack ALU, Verilog for a Tang Nano 9K |
| `ipsc/` | PBMC-to-iPSC workflow reference, bench calculators, ISSCR 2023 checklist |
| `lab-supply/` | Lab supply-chain demo on synthetic numbers (`model.js`, `test_model.mjs`) |
| `luminex/` | Luminex 4PL dashboard — **built elsewhere**, Vite output copied in |
| `qpcr/` | qPCR atlas — **built elsewhere**, Vite output copied in |
| `nicotine/` | Per-subject qPCR reanalysis, four brain genes |
| `psilocin/` | Psilocin / 5-HT2A docking |
| `sert/` | SERT S438T escitalopram docking |
| `mv-h/` | Measles H retargeting to HER2, interface decomposition |
| `vaccine/` | SARS-CoV-2 S1 multi-epitope design pipeline |

`snp-annotator/` and the PGx demo are linked from `/work/` but live in other repos
(`fabzy4L/snp-annotator` serves at `fabzy4l.github.io/snp-annotator/`; PGx is on blkphxlabs.com).

`luminex/` and `qpcr/` hold compiled bundles. Don't hand-edit files under their `assets/`;
rebuild in the source repo and copy the output across.

---

## Conventions for a project page

Each page is one self-contained `index.html`: inline `<style>`, inline `<script>`, images as
siblings in the same folder. Copy the nearest existing page rather than starting from scratch.

**Palette and type** — every page declares the same CSS variables in `:root`:

```
--bg: #0a0a09   --ink: #f0ede8   --accent: #e8520a
--text / --text-soft / --text-muted / --hair / --accent-line / --accent-wash
--pixel: 'Silkscreen' (headings, labels)   --serif: Georgia (body)
```

Keep the variable system when editing styles. `#e8520a` is the only accent.

**Head** — every page carries the shared favicon, not a page-specific one:

```html
<link rel="icon" type="image/png" sizes="32x32" href="../assets/favicon-32.png" />
<link rel="apple-touch-icon" href="../assets/apple-touch-icon.png" />
```

**Navigation** — a `← Work` link back to `../work/` at top and bottom, plus prev/next links to
neighbouring pages in the same section where they exist.

**Figures** — `<figure>` with `loading="lazy"`, a specific `alt` (instrument, voltage,
magnification, what is visible), and a `<figcaption>` giving the conditions and what the reader is
looking at. Say when an image is a generated illustration rather than experimental data.

**Scope line** — every page ends with a plain statement of what was and wasn't measured
("All results predicted. No binding or viral entry was measured here."), plus the source repo and
the result files the numbers were read from. Private repos are marked private.

**Adding a card to `/work/`** — a card is an `<a class="card wide">` holding optional `<figure>`
images, a `<p class="card-body">` and a `<p class="card-skills">` of dot-separated methods. Put it
in the section it belongs to and keep its numbers in step with the page it links to; the card text
is the most common place for a stale figure to survive a page rewrite.

---

## Claims

This site carries Fabian's name and real published work. Everything in
`~/.claude/CLAUDE.md` on writing applies here, and two rules matter most:

- Give the number and the conditions; don't grade the work. Computational results are predicted,
  in silico or candidate. Nothing is "validated" or "demonstrated" without an experiment.
- Never add a credential, standard or certification he hasn't confirmed. An ISO 9001 line that had
  been carried over from an old resume was removed from `bioprint/` on 2026-12-26; what he has is
  standards coursework (ASTM, SAE, API, ISO) from metallurgy training and an ASTM D638-based
  tensile method he wrote for hydrogels.

Publications are described by his actual role (first author, second author, co-author) and the
institution the work came from.

---

## Deploy

Pages builds from `main` automatically; a push is live in roughly a minute.

```bash
git add -A
git commit -m "update"
git push
```

Check the live URL after pushing, not just the local file. A page rewrite can silently drop a head
tag that an earlier commit added across the whole site.

---

## What not to commit

See `.gitignore`. Never commit `.env` files or anything with API keys, Claude config or session
files, or OS junk. Don't modify `.gitignore`.

---

## Notes for Claude Code

- Static HTML only. No build system, npm or frameworks unless asked.
- Commit messages lowercase and minimal (`update`, `add vaccine page`, `fix email`).
- No AI tool attribution, co-authorship trailers or generator signatures anywhere in the code or
  in commit messages.
- Ask before deleting, moving or renaming pages, images or the repos they point at.
