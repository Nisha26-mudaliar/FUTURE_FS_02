import axios from "axios";

function LeadList({ leads, fetchLeads }) {

  const updateStatus = async (id, status) => {
    await axios.put(`http://localhost:5000/api/leads/${id}`, { status });
    fetchLeads();
  };

  const deleteLead = async (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this lead?");
  if (!confirmDelete) return;

  await axios.delete(`http://localhost:5000/api/leads/${id}`);
  fetchLeads();
};

  const getStatusColor = (status) => {
    if (status === "new") return "#2563eb";
    if (status === "contacted") return "#f59e0b";
    if (status === "converted") return "#16a34a";
    return "#6b7280";
  };

  return (
    <div>
      {leads.map((lead) => (
        <div
          key={lead._id}
          style={{
            borderRadius: "12px",
            marginBottom: "20px",
            padding: "25px",
            backgroundColor: "white",
            boxShadow: "0 6px 15px rgba(0,0,0,0.06)",
            border: "1px solid #eee"
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <h3>{lead.name}</h3>

            <span
              style={{
                padding: "5px 12px",
                borderRadius: "20px",
                fontSize: "12px",
                color: "white",
                backgroundColor: getStatusColor(lead.status)
              }}
            >
              {lead.status.toUpperCase()}
            </span>
          </div>

          <p style={{ marginTop: "10px" }}>
            <strong>Email:</strong> {lead.email}
          </p>

          <p>
            <strong>Source:</strong> {lead.source}
          </p>

          <p>
            <strong>Notes:</strong> {lead.notes || "No notes added"}
          </p>

          <div style={{ marginTop: "15px" }}>
            <select
              value={lead.status}
              onChange={(e) => updateStatus(lead._id, e.target.value)}
              style={{
                padding: "8px",
                borderRadius: "6px",
                border: "1px solid #ddd"
              }}
            >
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="converted">Converted</option>
            </select>

            <button
              onClick={() => deleteLead(lead._id)}
              style={{
                marginLeft: "10px",
                padding: "8px 12px",
                backgroundColor: "#dc2626",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                transition: "0.3s"
              }}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default LeadList;