import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Ensure global.fetch doesn't crash if it's already defined as a getter
if (typeof global !== 'undefined' && !('fetch' in global)) {
  try {
    (global as any).fetch = window.fetch;
  } catch (e) {
    console.warn('Could not set global.fetch:', e);
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
