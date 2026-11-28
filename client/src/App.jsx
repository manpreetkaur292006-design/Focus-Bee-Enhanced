import { Navigate, Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar";
import LiveEvents from "./components/LiveEvents";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Focus from "./pages/Focus";
import Dashboard from "./pages/Dashboard";
import Stats from "./pages/Stats";
import Hive from "./pages/Hive";
import Admin from "./pages/Admin";

export default function App() {
  return (
    <>
      <NavBar />
      <LiveEvents />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/focus" element={<ProtectedRoute><Focus /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/stats" element={<ProtectedRoute><Stats /></ProtectedRoute>} />
          <Route path="/hive" element={<ProtectedRoute><Hive /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute adminOnly><Admin /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}
