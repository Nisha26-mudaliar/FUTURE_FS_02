import { useEffect, useState } from "react";
import axios from "axios";
import LeadForm from "./components/LeadForm";
import LeadList from "./components/LeadList";

function App() {
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");

  const fetchLeads = async () => {
    const res = await axios.get("http://localhost:5000/api/leads");
    setLeads(res.data);
  };



  useEffect(() => {
    fetchLeads();
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f4f6f9",
        padding: "0"
      }}
    >
      <div
      style={{
        width: "100%",
        backgroundColor: "white",
        padding: "40px",
        borderRadius: "0px",
      }}
      >
        
        <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
          Client Lead Management System
        </h1>
        <div
  style={{
    position: "relative",
    marginBottom: "25px"
  }}
>
  <span
    style={{
      position: "absolute",
      left: "12px",
      top: "50%",
      transform: "translateY(-50%)",
      color: "#9ca3af",
      fontSize: "14px"
    }}
  >
    🔍
  </span>

  <input
    type="text"
    placeholder="Search by name or email..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    style={{
      width: "100%",
      padding: "12px 12px 12px 38px",
      borderRadius: "30px",
      border: "2px solid #e5e5ec",
      outline: "none",
      fontSize: "14px",
      boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
      transition: "0.3s"
    }}
  />
</div>

      {/* Dashboard Stats */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "30px"
        }}
      >
        <StatCard title="Total" value={leads.length} color="#1f2937" />
        <StatCard
          title="New"
          value={leads.filter(l => l.status === "new").length}
          color="#2563eb"
        />
        <StatCard
          title="Contacted"
          value={leads.filter(l => l.status === "contacted").length}
          color="#f59e0b"
        />
        <StatCard
          title="Converted"
          value={leads.filter(l => l.status === "converted").length}
          color="#16a34a"
        />
      </div>

        <LeadForm fetchLeads={fetchLeads} />
        <LeadList
          leads={leads.filter(
            l =>
              l.name.toLowerCase().includes(search.toLowerCase()) ||
              l.email.toLowerCase().includes(search.toLowerCase())
          )}
          fetchLeads={fetchLeads}
        />
      </div>
    </div>
  );
}
function StatCard({ title, value, color }) {
  return (
    <div
      style={{
        flex: 1,
        backgroundColor: "lavenderblush",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
        borderTop: `4px solid ${color}`
      }}
    >
      <h4 style={{ color: "#6b7280" }}>{title}</h4>
      <h2 style={{ marginTop: "10px" }}>{value}</h2>
    </div>
  );
}
export default App;