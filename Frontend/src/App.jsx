import { Routes, Route } from "react-router-dom";

import MainLayout from './layouts/MainLayout';
import Home from './pages/customer/Home';
import Trips from './pages/customer/Trips';
import Login from "./pages/customer/Login";
import Register from "./pages/customer/Register";

import Dashboard from "./pages/admin/Dashboard";

function App() {
    return (
            <Routes>
                {/* User Routes */}
                <Route element={<MainLayout/>}>
                    <Route path="/" element={<Home />} />
                    <Route path="/trips" element={<Trips />} />
                </Route>

                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Admin Routes */}
                <Route path="/admin" element={<Dashboard />} />
            </Routes>
    );
}

export default App;