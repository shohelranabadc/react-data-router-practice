import { Outlet } from "react-router"
import Footer from "./components/Footer"
import Header from "./components/Header"




function App() {
  return (
    <>
    <Header />

    <Outlet />

    <footer>
      <Footer />
    </footer>
    </>
  )
}

export default App
