import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./Layout/MainLayout";
import Home from "./Page/Home";
import About from "./Page/About";
import Words from "./Page/Words";
import Phrases from "./Page/Phrases";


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
