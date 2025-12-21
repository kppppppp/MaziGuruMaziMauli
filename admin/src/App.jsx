import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./page/Login.jsx";
import Dashboard from "./page/Dashboard.jsx";
import CattleList from "./page/CattleList.jsx";
import AddCattle from "./page/AddCattle.jsx"; 
import Adoptions from "./page/Adoptions.jsx";
import Contacts from "./page/Contacts.jsx";
import Donations from "./page/Donations.jsx";
import Revenue from "./page/Revenue.jsx";

import ProtectedRoute from "./ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* LOGIN PAGE */}
        <Route path="/" element={<Login />} />

        {/* PROTECTED ROUTES */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/cattle"
          element={
            <ProtectedRoute>
              <CattleList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-cattle"
          element={
            <ProtectedRoute>
              <AddCattle />
            </ProtectedRoute>
          }
        />

        <Route
          path="/adoptions"
          element={
            <ProtectedRoute>
              <Adoptions />
            </ProtectedRoute>
          }
        />

        <Route
          path="/contacts"
          element={
            <ProtectedRoute>
              <Contacts />
            </ProtectedRoute>
          }
        />

        <Route
          path="/donations"
          element={
            <ProtectedRoute>
              <Donations />
            </ProtectedRoute>
          }
        />

        <Route
          path="/revenue"
          element={
            <ProtectedRoute>
              <Revenue />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
