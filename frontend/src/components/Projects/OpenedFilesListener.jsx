// TypeTeX: modified from TexOwl (https://github.com/MatilyLabs/TexOwl), 2026-12-18: renamed to TypeTeX. See CHANGES.md.
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { isDesktop, takeOpenedFiles } from '../../services/desktop.js';

/**
 * Desktop app: a .tex file opened with TypeTeX (double-click, "Open with",
 * dropped on the app icon) is handed over by the app, at start-up or while
 * TypeTeX is running, and opened on the "Opening…" page.
 */
export default function OpenedFilesListener() {
  const navigate = useNavigate();

  useEffect(() => {
    if (!isDesktop()) return undefined;
    const collect = async () => {
      const files = await takeOpenedFiles();
      // Several files at once: open the last one; the others stay on disk untouched.
      if (files.length) navigate('/app/open', { state: { path: files[files.length - 1] } });
    };
    window.typetexFilesOpened = collect;
    collect();
    return () => { if (window.typetexFilesOpened === collect) delete window.typetexFilesOpened; };
  }, [navigate]);

  return null;
}
