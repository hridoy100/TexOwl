// TypeTeX: modified from TexOwl (https://github.com/MatilyLabs/TexOwl), 2026-12-18: renamed to TypeTeX. See CHANGES.md.
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useSettingsStore = create(
  persist(
    (set) => ({
      theme: 'dark',
      fontSize: 14,
      wordWrap: true,
      autoCompile: false,
      // When a compile needs a package that is not installed: 'ask' | 'always' | 'never'
      missingPackages: 'ask',
      
      setTheme: (theme) => set({ theme }),
      setFontSize: (fontSize) => set({ fontSize }),
      setWordWrap: (wordWrap) => set({ wordWrap }),
      setAutoCompile: (autoCompile) => set({ autoCompile }),
      setMissingPackages: (missingPackages) => set({ missingPackages }),
    }),
    {
      name: 'typetex-settings', // localStorage unique key
    }
  )
);
