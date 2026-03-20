import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import Home from "./page/Home";
import About from "./page/About";
import Words from "./page/Words";
import Phrases from "./page/Phrases";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/*SIN layout */}
        

        {/*CON layout */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/palabras" element={<Words />} />
          <Route path="/frases" element={<Phrases />} />
          <Route path="/nosotros" element={<About />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
