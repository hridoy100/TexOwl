// TypeTeX: modified from TexOwl (https://github.com/MatilyLabs/TexOwl), 2026-12-18.
/**
 * TypeTeX reads its settings from TYPETEX_* environment variables. Settings
 * written for TexOwl (TEXOWL_*) still work: each one is copied to its
 * TYPETEX_* name unless that name is already set.
 * Import this module before any other backend module reads process.env.
 */
for (const [name, value] of Object.entries(process.env)) {
  if (!name.startsWith('TEXOWL_')) continue;
  const current = `TYPETEX_${name.slice('TEXOWL_'.length)}`;
  if (process.env[current] === undefined) process.env[current] = value;
}
