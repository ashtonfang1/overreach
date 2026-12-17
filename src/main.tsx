import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/bricolage-grotesque/index.css';
import '@fontsource-variable/atkinson-hyperlegible-next/index.css';
import './styles/app.css';
import App from './App.tsx';
import ErrorBoundary from './components/ErrorBoundary.tsx';
import { applyTheme, readStoredTheme } from './hooks/useTheme.ts';

applyTheme(readStoredTheme());

const container = document.getElementById('root');
if (!container) throw new Error('Root element not found');

createRoot(container).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
