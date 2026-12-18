// TypeTeX: modified from TexOwl (https://github.com/MatilyLabs/TexOwl), 2026-12-18: renamed to TypeTeX. See CHANGES.md.
import React, { useEffect, useState } from 'react';
import Header from './Header.jsx';
import useTheme from '../../hooks/useTheme.js';

export default function AppShell({ children }) {
  useTheme(); // applies the persisted theme class to <html>
  const [focusMode, setFocusMode] = useState(false);

  useEffect(() => {
    const handleFocusMode = (event) => setFocusMode(Boolean(event.detail?.active));
    window.addEventListener('typetex:focus-mode-change', handleFocusMode);
    return () => window.removeEventListener('typetex:focus-mode-change', handleFocusMode);
  }, []);

  return (
    <div className="h-screen w-screen flex flex-col bg-surface text-ink overflow-hidden">
      {!focusMode && <Header />}
      <main className="flex-1 overflow-hidden flex flex-col relative">
        {children}
      </main>
    </div>
  );
}
