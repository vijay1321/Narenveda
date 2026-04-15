import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

console.log('[Narenveda] Starting App...');

try {
  const rootElement = document.getElementById('root');
  if (!rootElement) {
    throw new Error('Root element not found! Make sure <div id="root"></div> exists in index.html');
  }

  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  console.log('[Narenveda] App rendered successfully');
} catch (error) {
  console.error('[Narenveda] Fatal boot error:', error);
  document.body.style.background = '#1a0000';
  document.body.innerHTML = `
    <div style="padding: 40px; color: white; font-family: sans-serif;">
      <h1 style="color: #ff5f30;">System Error</h1>
      <p>Failed to initialize the 3D Studio. This is usually due to a missing dependency or invalid export.</p>
      <pre style="background: #000; padding: 20px; border-radius: 8px; color: #ff5f30;">${error.message}\n${error.stack}</pre>
    </div>
  `;
}
