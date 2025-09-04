import ReactDOM from 'react-dom/client';
import { App } from './App';

const rootEl = document.getElementById('root');
if (rootEl) {
  if (rootEl.innerHTML !== '<!--app-->') {
      console.log('Hydrating app...');
      ReactDOM.hydrateRoot(rootEl, <App />);
  } else {
    const root = ReactDOM.createRoot(rootEl);
    root.render(<App />);
  }
}
