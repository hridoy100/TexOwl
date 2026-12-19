# Changes from TexOwl

TypeTeX is a modified version of **TexOwl** by Ripon Chandra Malo and Matily.
The original source code is at https://github.com/MatilyLabs/TexOwl.
TypeTeX is not the original TexOwl and is not made or endorsed by its authors.

This file describes, in plain words, what TypeTeX changed, added or removed
compared with the original TexOwl, as the additional terms in [NOTICE](NOTICE)
require. Every source file we changed also carries a dated note at its top;
files that cannot hold a comment are listed below.

## 2026-12-18: TypeTeX rebrand (based on TexOwl 1.0.3, commit d7b39a4)

### Changed

- **Name.** The product is now called TypeTeX. The name TexOwl was replaced in
  the user interface, error messages, installer, documentation, package names,
  the desktop sidecar (`typetex-node`) and the browser storage keys
  (`typetex-*`). TexOwl is named only in the credit lines.
- **Logo and artwork.** The owl logo was replaced by the TypeTeX logo (a woven
  "T" icon and an outlined "TypeTeX" wordmark) in the app header, About page,
  splash screen, favicon, app icons (`src-tauri/icons/`), macOS DMG background,
  Windows installer header and sidebar, and the README hero images. The logo
  sources are in `branding/typetex/`; `branding/texowl/` was removed.
- **App identity.** The desktop app ID is now `io.github.hridoy100.typetex`
  (was `org.matily.texowl`), the publisher is "TypeTeX", the Windows registry
  key is `Software\TypeTeX\TypeTeX`, and the keychain entry uses the new app ID.
  TypeTeX therefore keeps its data separately from an installed TexOwl.
- **Links.** Source, release, update and issue links point to the TypeTeX
  repository at https://github.com/hridoy100/TypeTeX.
- **Environment variables.** Settings are read from `TYPETEX_*` variables. Old
  `TEXOWL_*` variables still work (`backend/src/config/legacyEnv.js`).
- **Project history.** New history checkpoints are written with
  `TypeTeX-Trigger` and `TypeTeX-Label` lines; checkpoints made by TexOwl
  (`TexOwl-Trigger`, `TexOwl-Label`) are still read.
- **GitHub sign-in.** The TexOwl OAuth App Client ID was removed, so sign-in is
  hidden until a TypeTeX OAuth App is registered (`shared/constants.js`, or set
  `TYPETEX_GITHUB_CLIENT_ID`).
- **Licence texts.** The About page, README, installer terms, `CITATION.cff`,
  `llms.txt`, `package.json` and `Cargo.toml` now credit "the TypeTeX
  contributors" and carry the line "Based on TexOwl by Ripon Chandra Malo and
  Matily, https://github.com/MatilyLabs/TexOwl". `CONTRIBUTING.md` no longer
  asks contributors to grant a relicensing right to TexOwl's authors;
  contributions are licensed under AGPL-3.0-only with the NOTICE terms.
- **README and installer claims.** "Signed installer" wording was removed
  until TypeTeX has its own signing certificates.

### Kept unchanged on purpose

- `NOTICE` and `LICENSE` are unchanged.
- On-disk names that existing projects depend on: the `.texowl/` folder inside
  synced projects (history bundle, project.json, replaced copies), temporary
  suffixes such as `.texowl-tmp` and `.texowl-partial`, the build folder
  `.texowl-before-run`, and the history format markers `texowl-git-bundle-v1`
  and `texowl-storage-format`. Projects made with TexOwl open in TypeTeX with
  their history.
- Test log fixtures in `backend/test/fixtures/` (recorded LaTeX output).

### Files changed that cannot carry a comment

`package.json`, `package-lock.json`, `frontend/package.json`,
`frontend/package-lock.json`, `backend/package.json`,
`backend/package-lock.json`, `src-tauri/tauri.conf.json`,
`src-tauri/capabilities/app.json`, `src-tauri/capabilities/default.json`,
`src-tauri/Cargo.lock`, `llms.txt`, `src-tauri/installer/TERMS.txt`, and all
images in `src-tauri/icons/` and `src-tauri/installer/`.

### Added

- `CHANGES.md` (this file), `branding/typetex/`, `backend/src/config/legacyEnv.js`.
