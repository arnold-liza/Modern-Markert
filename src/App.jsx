import { Routes, Route } from 'react-router-dom'
import Navbar from './component/Navbar'
import Home from './page/Home'
import About from './page/About'
import Services from './page/Services.jsx'
import Contact from './page/Contact'
import NotFound from './page/NotFound'

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App