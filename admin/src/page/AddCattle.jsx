import React, { useState } from "react";
import axios from "../utils/api";
import "./AddCattle.css";

export default function AddCattle() {

  const [form, setForm] = useState({
    name: "",
    type: "Cow",
    age: "",
    price: "",
  });

  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = new FormData();
    data.append("name", form.name);
    data.append("type", form.type);
    data.append("age", form.age);
    data.append("price", form.price);
    data.append("image", image);

    try {
      await axios.post("/cattle/add", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setSuccess(true);
      setForm({ name: "", type: "Cow", age: "", price: "" });
      setImage(null);
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to add cattle.");
    }

    setLoading(false);
  };

  return (
    <div className="add-wrapper">

      <h2 className="title">Add New Cattle</h2>

      <form className="add-form" onSubmit={handleSubmit}>
        
        <label>Name</label>
        <input name="name" required value={form.name} onChange={handleChange} />

        <label>Type</label>
        <select name="type" value={form.type} onChange={handleChange}>
          <option value="Cow">Cow</option>
          <option value="Bull">Bull</option>
          <option value="Calf">Calf</option>
        </select>

        <label>Age</label>
        <input name="age" required value={form.age} onChange={handleChange} />

        <label>Monthly Price (₹)</label>
        <input
          name="price"
          type="number"
          required
          value={form.price}
          onChange={handleChange}
        />

        <label>Upload Image</label>
        <input type="file" required onChange={(e) => setImage(e.target.files[0])} />

        <button className="submit-btn" disabled={loading}>
          {loading ? "Uploading..." : "Add Cattle"}
        </button>
      </form>

      {success && (
        <div className="popup">
          <p>🎉 Cattle Added Successfully!</p>
          <button onClick={() => setSuccess(false)}>OK</button>
        </div>
      )}
    </div>
  );
}
