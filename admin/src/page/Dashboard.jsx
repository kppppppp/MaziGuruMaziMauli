import React, { useEffect, useState } from "react";
import "./Dashboard.css";
import Sidebar from "../Components/Sidebar";
import Topbar from "../Components/Topbar";
import api from "../utils/api";

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token"); // ✅ FIXED KEY

    if (!token) {
      console.log("No token found");
      return;
    }

    api
      .get("/api/admin/stats", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        console.log("Stats loaded:", res.data);
        setStats(res.data);
      })
      .catch((err) => {
        console.log("Stats fetch error:", err);
      });
  }, []);

  if (!stats)
    return (
      <p style={{ textAlign: "center", marginTop: "50px" }}>
        Loading dashboard...
      </p>
    );

  return (
    <div className="admin-layout">
      <Sidebar />
      <div className="admin-main">
        <Topbar />

        <div className="dashboard-container">
          <h2 className="dashboard-title">📊 Admin Dashboard</h2>

          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total Cattle</h3>
              <p className="stat-number">{stats.totalCattle}</p>
            </div>

            <div className="stat-card">
              <h3>Total Adoptions</h3>
              <p className="stat-number">{stats.totalAdoptions}</p>
            </div>

            <div className="stat-card">
              <h3>Total Donations</h3>
              <p className="stat-number">₹{stats.totalDonations}</p>
            </div>

            <div className="stat-card">
              <h3>Your 10% Revenue</h3>
              <p className="stat-number highlight">₹{stats.yourRevenue}</p>
            </div>
          </div>

          <div className="dashboard-section">
            <h3>Recent Adoptions</h3>

            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Cattle</th>
                  <th>User</th>
                  <th>Amount</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {stats.recent.map((item, index) => (
                  <tr key={index}>
                    <td>{item.cattleId?.name || "Unknown"}</td>
                    <td>{item.name}</td>
                    <td>₹{item.amount}</td>
                    <td>{new Date(item.date).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
}
