import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom';

import App from './App'

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './assets/css/gs-general.css'
import './assets/css/gs-modal.css'
import './assets/css/gs-table.css'

const root = createRoot(document.getElementById('root')!);

async function bootstrap() {
  root.render(
    <StrictMode>
      <BrowserRouter>
        <App/>
      </BrowserRouter>
    </StrictMode>
  )
}

bootstrap();