import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AuthGuard from "./components/AuthGuard";
import Profile from "./pages/Profile";

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={
                <AuthGuard>
                    <Dashboard />
                </AuthGuard>
            } />
            <Route path="/profile" element={
                <AuthGuard>
                    <Profile />
                </AuthGuard>
            } />
            <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
    );
};

export default AppRoutes;