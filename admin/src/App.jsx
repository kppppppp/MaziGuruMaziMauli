import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CattleList from "./pages/CattleList";
import AddCattle from "./pages/AddCattle";
import Adoptions from "./pages/Adoptions";
import ProtectedRoute from "./ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* LOGIN */}
        <Route path="/" element={<Login />} />
<Route path="/Dashboard" element={<Dashboard />} />

        {/* PROTECTED ROUTES */}
        <Route
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
          path="/dashboard"
        />

        <Route
          element={
            <ProtectedRoute>
              <CattleList />
            </ProtectedRoute>
          }
          path="/cattle"
        />

        <Route
          element={
            <ProtectedRoute>
              <AddCattle />
            </ProtectedRoute>
          }
          path="/add-cattle"
        />

        <Route
          element={
            <ProtectedRoute>
              <Adoptions />
            </ProtectedRoute>
          }
          path="/adoptions"
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
