import { Route, Routes } from "react-router"
import Home from "./pages/Home"
import PcHeader from "./components/headerComponent/PCHeader"

 //Hello world
export default function App() {
  return (

    <>

      <header>
        <PcHeader />
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </main>

      <footer>

      </footer>

    </>

  )
}