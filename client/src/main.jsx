import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import './styles/globals.css';
import './styles/portfolio.css';
import './styles/admin.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
        <Toaster position="bottom-center" toastOptions={{ style: { background: '#14141a', color: '#f6f6f8', border: '1px solid rgba(255,255,255,0.14)' } }} />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
