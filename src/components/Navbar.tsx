import {Link, useNavigate } from "react-router-dom";

const Navbar = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <nav className="bg-gray-800 text-white px-6 py-3 flex justify-between">
            <div>
                <img src="vite.svg" alt="" />
            </div>
            <div className="space-x-4 flex items-center justify-center">
                <Link to="/dashboard" className="hover:underline">Dashboard</Link>
                <Link to="/profile" className="hover:underline">Profile</Link>
            </div>
            <button onClick={handleLogout} className="hover:underline">Logout</button>
        </nav>
    );
};

export default Navbar;