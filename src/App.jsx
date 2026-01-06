import { Routes, Route, Navigate } from "react-router-dom";
import Register from "./components/Register";

export default function App() {
  return (
    <Routes>
      {/* root path */}
      <Route path="/" element={<Register />} />

      {/* direct path */}
      <Route path="/register" element={<Register />} />

      {/* fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

