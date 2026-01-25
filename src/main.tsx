import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import '@/index.css'
import App from '@/App.tsx'
import "@fontsource/pt-sans";
import "@fontsource/pt-sans/700.css";
import "@fontsource/bebas-neue";


createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <App/>
    </StrictMode>,
)
