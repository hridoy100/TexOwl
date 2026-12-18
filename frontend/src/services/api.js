// TypeTeX: modified from TexOwl (https://github.com/MatilyLabs/TexOwl), 2026-12-18: renamed to TypeTeX. See CHANGES.md.
import axios from 'axios';

const api = axios.create({
  baseURL: '/api', // Vite proxy handles routing to http://localhost:3001
  headers: {
    'Content-Type': 'application/json',
    // Marks requests from TypeTeX's own page; the server requires it for
    // actions that start programs (TeX and package installs).
    'X-TypeTeX': '1',
  },
});

export default api;
