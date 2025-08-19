import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import NotFound from "../pages/NotFound";
import Dashboard from "../pages/Dashboard";
import DietSelection from "../pages/DietSelection";
export default function ReactRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/diet-selection" element={<DietSelection />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
