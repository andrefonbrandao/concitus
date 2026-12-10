import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ProvedorLocal } from './anotacoes/contexto';
import { App } from './App';
import './estilos.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ProvedorLocal>
      <App />
    </ProvedorLocal>
  </StrictMode>,
);
