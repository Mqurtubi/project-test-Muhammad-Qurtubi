import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import IdeasPage from "../pages/IdeasPage";
export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/ideas" replace />} />
        <Route path="/ideas" element={<IdeasPage />} />
      </Routes>
    </BrowserRouter>
  );
}
