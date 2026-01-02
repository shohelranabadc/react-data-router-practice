import { Outlet } from "react-router"
import Navbar from "./components/Navbar"
import Logo from "./components/Logo"
import Cart from "./components/Cart"
import Footer from "./components/Footer"




function App() {
  return (
    <>
    <header className="flex justify-between px-8 py-4 bg-amber-500">
      <Logo /> <Navbar /> <Cart />
    </header>

    <Outlet />

    <footer>
      <Footer />
    </footer>
    </>
  )
}

export default App
