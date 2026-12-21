import { Outlet } from "react-router-dom";
import Navbar from "../components/common/Navbar";

export default function MainLayout() {
  return (
    <>
        <header>
            <Navbar/>
        </header>

        <main>
            <Outlet/>
        </main>
        
        <footer>
            <p>Bus ticket Booking System</p>
        </footer>
    </>
  );
}
