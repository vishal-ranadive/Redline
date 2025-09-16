import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { PrimeReactProvider, PrimeReactContext } from 'primereact/api'; 
import { BrowserRouter } from 'react-router-dom'  
import { Provider } from 'react-redux';
import { store } from './app/store.ts';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <PrimeReactProvider>
        <Provider store={store}>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </Provider>     
      </PrimeReactProvider> 
   
  </StrictMode>,
)
