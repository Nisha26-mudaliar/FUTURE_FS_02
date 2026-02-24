import { useState } from "react";
import axios from "axios";

function LeadForm({ fetchLeads }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    source: "",
    notes: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/leads", formData);
    setFormData({ name: "", email: "", source: "", notes: "" });
    fetchLeads();
  };

  const inputStyle = {
    padding: "12px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    width: "100%",
    marginBottom: "15px"
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        marginBottom: "30px",
        backgroundColor: "#f9fafb",
        padding: "20px",
        borderRadius: "10px",
        border: "1px solid #eee"
      }}
    >
      <h3 style={{ marginBottom: "15px" }}>Add New Lead</h3>

      <input
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        style={inputStyle}
      />

      <input
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        style={inputStyle}
      />

      <input
        name="source"
        placeholder="Source"
        value={formData.source}
        onChange={handleChange}
        style={inputStyle}
      />

      <textarea
        name="notes"
        placeholder="Notes"
        value={formData.notes}
        onChange={handleChange}
        style={{ ...inputStyle, height: "80px" }}
      />

      <button
        type="submit"
        style={{
          padding: "12px 18px",
          backgroundColor: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontWeight: "600"
        }}
      >
        Add Lead
      </button>
    </form>
  );
}

export default LeadForm;