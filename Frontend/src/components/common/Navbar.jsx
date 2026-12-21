import { NavLink, Link } from "react-router-dom";

export default function Navbar() {

    const navLinkClass = ({ isActive }) => 
        isActive 
            ? "text-blue-600 font-semibold"
            : "text-gray-600 hover:text-blue-600 transition";
  return (
    <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

            {/* Logo */}
            <Link to="/" className="text-xl font-bold text-blue-600">
                BusBooking
            </Link>

            {/* Navigation Links */}
            <div>

                <NavLink to="/" end className={navLinkClass}>
                    Home
                </NavLink>

                <NavLink to="/trips" className={navLinkClass}>
                    Trips
                </NavLink>

                <NavLink to="/login" className={navLinkClass}>
                    Login
                </NavLink>

                <NavLink 
                    to="/register"
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                    Register
                </NavLink>
            </div>
        </div>
    </nav>
  );
}
