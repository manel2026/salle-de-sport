import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Programmes from "./components/Programmes";
import Pricing from "./components/Tarif";
import Contact from "./components/Contact";
import AdminLayout from "./components/AdminLayout";
import Dashboard from "./admin/Dashboard";
import Users from "./admin/Users";
import Programs from "./admin/Programs";
import Settings from "./admin/Setting";
import AdminLogin from "./admin/AdminLogin";
import AdminRoute from "./components/AdminRoute";
import { Navigate, Routes, Route } from "react-router-dom";

const App = () => {
    return (
        <>
            <Navbar />
            <Routes>
                <Route path="/" element={<Hero />} />
                <Route path="/programmes" element={<Programmes />} />
                <Route path="/tarifs" element={<Pricing />} />
                <Route path="/contact" element={<Contact />} />
                
                <Route path="/admin/login" element={<AdminLogin />} />

                <Route element={<AdminRoute />}>
                    <Route path="/admin" element={<AdminLayout />}>
                        <Route index element={<Navigate to="/admin/dashboard" replace />} />
                        <Route path="dashboard" element={<Dashboard />} />
                        <Route path="users" element={<Users />} />
                        <Route path="programs" element={<Programs />} />
                        <Route path="settings" element={<Settings />} />
                    </Route>
                </Route>
            </Routes>
        </>
    );
};

export default App;