import React, { useState } from "react";
// Update this path to match your folder structure exactly
// If StudentDashboard is in src/components, use "../components/StudentDashboard"
// If it is in src/pages, use "./StudentDashboard"
import StudentDashboard from "./StudentDashboard"; 

const AdminBatchView = () => {
  const [batchId, setBatchId] = useState("");
  const [activeSearch, setActiveSearch] = useState(null);

  const handleSearch = (e) => {
    e.preventDefault();
    if (batchId.trim()) {
      setActiveSearch(batchId.trim());
    }
  };

  return (
    <div className="p-3">
      {/* Search Header */}
      <div className="card shadow-sm border-0 p-4 mb-4" style={{ borderLeft: "8px solid #00d2ff" }}>
        <h5 className="fw-bold mb-3 text-dark">Monitor Batch Schedule</h5>
        <form onSubmit={handleSearch} className="d-flex gap-2">
          <input
            type="text"
            className="form-control w-25 shadow-sm"
            placeholder="e.g., 201 or IT2020"
            value={batchId}
            onChange={(e) => setBatchId(e.target.value)}
          />
          <button type="submit" className="btn btn-info px-4 text-dark fw-bold shadow-sm">
            View Timetable
          </button>
        </form>
      </div>

      {/* Result Area */}
      {activeSearch ? (
        <div className="bg-white rounded shadow-sm">
          {/* Passing batchId as a prop to your existing component */}
          <StudentDashboard adminViewBatchId={activeSearch} />
        </div>
      ) : (
        <div className="text-center py-5 text-muted bg-white rounded shadow-sm border">
          <i className="bi bi-calendar4-week fs-1 text-info opacity-50"></i>
          <p className="mt-2 fw-medium">Search for a Batch ID to view their weekly schedule.</p>
        </div>
      )}
    </div>
  );
};

export default AdminBatchView;