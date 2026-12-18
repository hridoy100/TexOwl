// TypeTeX: modified from TexOwl (https://github.com/MatilyLabs/TexOwl), 2026-12-18: renamed to TypeTeX. See CHANGES.md.
/**
 * Projects saved in a folder the user chose.
 *
 * The user picks a parent folder (for example D:\Papers or a Dropbox
 * folder); TypeTeX creates a new sub-folder named after the project there
 * and keeps the project's files in it, edited in place. TypeTeX's own data
 * (history, build files) stays in the data directory.
 */
import fs from 'fs';
import path from 'path';
import { dataDir, registerProjectLocation } from '../config/paths.js';
import { folderNameFor } from './syncService.js';

const fail = (status, message) => Object.assign(new Error(message), { status });

const inside = (child, parent) => {
  const rel = path.relative(parent, child);
  return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel));
};

/** Check the parent folder the user picked; returns its absolute path. */
export function validateParentFolder(input) {
  const raw = typeof input === 'string' ? input.trim() : '';
  if (!raw) throw fail(400, 'Choose a folder for the project.');
  if (!path.isAbsolute(raw)) throw fail(400, 'Use a full folder path, for example D:\\Papers or /Users/you/Papers.');
  const parent = path.resolve(raw);
  let stat;
  try { stat = fs.statSync(parent); } catch { throw fail(400, `The folder ${parent} does not exist.`); }
  if (!stat.isDirectory()) throw fail(400, `${parent} is not a folder.`);
  if (inside(parent, dataDir)) {
    throw fail(400, 'Choose a folder outside TypeTeX\'s own data folder.');
  }
  return parent;
}

/**
 * Create an empty sub-folder for a new project inside the chosen folder:
 * "<parent>/<Project name>", or "<Project name> (2)"... if that exists.
 */
export function createProjectFolder(parentInput, projectName) {
  const parent = validateParentFolder(parentInput);
  const base = folderNameFor(projectName);
  for (let n = 1; n < 1000; n++) {
    const folder = path.join(parent, n === 1 ? base : `${base} (${n})`);
    try {
      fs.mkdirSync(folder); // not recursive: fails if it already exists
      return folder;
    } catch (error) {
      if (error.code === 'EEXIST') continue;
      if (error.code === 'EACCES' || error.code === 'EPERM') {
        throw fail(400, `TypeTeX may not write in ${parent}. Choose another folder.`);
      }
      throw error;
    }
  }
  throw fail(400, `Too many folders named "${base}" in ${parent}.`);
}

/** Undo createProjectFolder after a failed creation (the folder is new and ours). */
export function discardProjectFolder(projectId, folder) {
  registerProjectLocation(projectId, null);
  if (folder) {
    try { fs.rmSync(folder, { recursive: true, force: true }); } catch { /* keep the original error */ }
  }
}
