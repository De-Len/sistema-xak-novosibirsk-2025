import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './normalize.css'
import './index.css'
import App from './App.jsx'
import "primereact/resources/primereact.min.css";
import "primereact/resources/themes/lara-dark-green/theme.css";
import "@cdek-it/react-ui-kit/dist/theme-dark.css";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
