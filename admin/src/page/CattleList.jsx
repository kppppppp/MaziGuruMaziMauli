import React, { useEffect, useState } from "react";
import axios from "axios";

export default function CattleList() {
  const [cattle, setCattle] = useState([]);

  const fetchCattle = async () => {
    const res = await axios.get("http://localhost:5000/api/cattle");
    setCattle(res.data);
  };

  const deleteCattle = async (id) => {
    if (!window.confirm("Delete this animal?")) return;

    await axios.delete(`http://localhost:5000/api/cattle/${id}`);
    fetchCattle();
  };

  useEffect(() => {
    fetchCattle();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Cattle List</h2>

      <div className="grid">
        {cattle.map((item) => (
          <div className="card" key={item._id}>
            <img
              src={`http://localhost:5000/uploads/${item.image}`}
              alt={item.name}
            />
            <h3>{item.name}</h3>
            <p>{item.type} • {item.age}</p>
            <p>₹{item.price}/month</p>

            <button onClick={() => deleteCattle(item._id)} className="delete">
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
