import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { ChakraProvider} from '@chakra-ui/react';
import theme from './theme';

function markAppReady() {
  const reveal = () => {
    document.documentElement.classList.add('app-ready');
    const overlay = document.getElementById('app-loading-overlay');
    if (overlay) {
      overlay.classList.add('is-hidden');
    }
  };

  if (document.readyState === 'complete') {
    reveal();
    return;
  }

  window.addEventListener('load', reveal, { once: true });
}

const rootElement = document.getElementById('root');
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <ChakraProvider theme={theme}>
        <App />
      </ChakraProvider>
    </BrowserRouter>
  </React.StrictMode>
);

// Check if we're in a react-snap environment
if (rootElement.hasChildNodes()) {
  // Hydrate for pre-rendered content
  ReactDOM.hydrateRoot(rootElement, app);
  markAppReady();
} else {
  // Normal render
  const root = ReactDOM.createRoot(rootElement);
  root.render(app);
  markAppReady();
}



