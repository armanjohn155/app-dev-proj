import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import HomePage from "@/pages/home.tsx"
import './styles/global.css'
import { BrowserRouter, Routes, Route} from "react-router";
import { Header } from "@/components/common/header";
import { Footer } from "@/components/common/footer";
import AboutPage from './pages/about'
import ContactPage from './pages/contact'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
    <Header/>
      <Routes>
        <Route path="/home" element={<HomePage/>} />
        <Route path="/about" element={<AboutPage/>}/>
        <Route path="/contact" element={<ContactPage/>}/>
      </Routes>

      <main className="flex flex-col items-center mt-20 gap-y-4">
        
      </main>
      <Footer/>
    </BrowserRouter>
  </StrictMode>,
)
