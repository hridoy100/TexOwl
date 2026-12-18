// TypeTeX: modified from TexOwl (https://github.com/MatilyLabs/TexOwl), 2026-12-18: renamed to TypeTeX. See CHANGES.md.
/**
 * Shared constants between frontend and backend.
 * Import in both: import { MAX_TEXT_FILE_SIZE } from '../../shared/constants.js';
 */

// File size limits (bytes)
export const MAX_TEXT_FILE_SIZE = 1 * 1024 * 1024;    // 1 MB
export const MAX_IMAGE_FILE_SIZE = 10 * 1024 * 1024;  // 10 MB

// Compilation
export const LATEX_TIMEOUT = 60000;          // 60 seconds
export const MAX_CONCURRENT_COMPILES = 2;
export const COMPILE_LOG_MAX_LENGTH = 5000;  // chars stored in DB

// "Sign in with GitHub": Client ID of the TypeTeX OAuth App (device flow
// enabled). A Client ID is public, not a secret. Empty: sign-in is hidden.
// TODO(TypeTeX): register a TypeTeX OAuth App on GitHub and put its Client ID
// here. The upstream TexOwl app's ID was removed so sign-in never shows the
// TexOwl name. Until then, set TYPETEX_GITHUB_CLIENT_ID to test sign-in.
export const GITHUB_CLIENT_ID = '';

// Supported compilers
export const COMPILERS = ['pdflatex', 'xelatex', 'lualatex'];
export const DEFAULT_COMPILER = 'pdflatex';

// File types
export const TEXT_EXTENSIONS = ['.tex', '.bib', '.cls', '.sty', '.bst', '.txt', '.md'];
export const IMAGE_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.gif', '.svg', '.pdf', '.eps'];
export const ALLOWED_EXTENSIONS = [...TEXT_EXTENSIONS, ...IMAGE_EXTENSIONS];

// Auto-save
export const AUTOSAVE_DEBOUNCE_MS = 1500;

// WebSocket message types
export const WS_TYPES = {
  SAVE: 'save',
  SAVED: 'saved',
  ERROR: 'error',
  PING: 'ping',
  PONG: 'pong',
};

// Project templates
export const TEMPLATES = [
  { id: 'article', name: 'Article', description: 'Standard LaTeX article' },
  { id: 'report', name: 'Report', description: 'Multi-chapter report' },
  { id: 'beamer', name: 'Beamer Presentation', description: 'Slide deck' },
  { id: 'thesis', name: 'Thesis', description: 'Graduate thesis template' },
  { id: 'letter', name: 'Letter', description: 'Formal letter' },
  { id: 'blank', name: 'Blank', description: 'Empty document to build your own' },
];
