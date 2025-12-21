import React, { useEffect, useState } from "react";
import Sidebar from "../Components/Sidebar";
import Topbar from "../Components/Topbar";
import api from "../utils/api";
import "./Adoptions.css";

export default function Adoptions() {
  const [requests, setRequests] = useState([]);

  const API_BASE = "https://mgmabackend-production.up.railway.app";

  const loadRequests = () => {
    const token = localStorage.getItem("token");

    api
      .get("/api/admin/adoptions", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setRequests(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleApprove = async (id) => {
    const token = localStorage.getItem("token");

    await api.post(
      `/api/admin/approve/${id}`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );

    loadRequests();
  };

  const handleReject = async (id) => {
    const token = localStorage.getItem("token");

    await api.post(
      `/api/admin/reject/${id}`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );

    loadRequests();
  };

  return (
    <div className="admin-layout">
      <Sidebar />
      <div className="admin-main">
        <Topbar />

        <div className="adoption-container">
          <h2>📑 Adoption Requests</h2>

          <table className="adoption-table">
            <thead>
              <tr>
                <th>Cattle</th>
                <th>User</th>
                <th>Amount</th>
                <th>Screenshot</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {requests.map((req) => (
                <tr key={req._id}>
                  <td>
                    <img
                      src={`${API_BASE}/uploads/${req.cattleId?.image}`}
                      alt=""
                      className="cow-img"
                    />
                    <br />
                    {req.cattleId?.name}
                  </td>

                  <td>
                    {req.name} <br />
                    {req.email} <br />
                    {req.phone}
                  </td>

                  <td>₹{req.amount}</td>

                  <td>
                    <a
                      href={`${API_BASE}/uploads/${req.paymentScreenshot}`}
                      target="_blank"
                      className="view-link"
                    >
                      View Screenshot
                    </a>
                  </td>

                  <td>
                    <span
                      className={
                        req.status === "approved"
                          ? "status approved"
                          : req.status === "rejected"
                          ? "status rejected"
                          : "status pending"
                      }
                    >
                      {req.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="approve-btn"
                      onClick={() => handleApprove(req._id)}
                    >
                      Approve
                    </button>

                    <button
                      className="reject-btn"
                      onClick={() => handleReject(req._id)}
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
