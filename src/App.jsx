import React from "react"
import { Route, Routes } from "react-router"
import Home from "./pages/Home"
import PcHeader from "./components/headerComponent/PCHeader"
import About from "./pages/About"
import ClubBoard from "./pages/ClubBoard"


export default function App() {
  return (

    <>

      <header>
        <PcHeader />
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} /> 
          <Route path="/board" element={<ClubBoard />} /> 
        </Routes>
      </main>

      <footer>

      </footer>

    </>

  )
}