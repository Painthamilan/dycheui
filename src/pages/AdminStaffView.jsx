import React, { useState } from 'react';
import StaffDashboardView from './StaffDashboardView'; // Reuse your existing staff grid logic

const AdminStaffView = () => {
  const [staffId, setStaffId] = useState('');
  const [activeSearch, setActiveSearch] = useState(null);

  const handleSearch = (e) => {
    e.preventDefault();
    setActiveSearch(staffId.toUpperCase());
  };

  return (
    <div className="animate-fade-in">
      <div className="card shadow-sm border-0 p-4 mb-4">
        <h5 className="fw-bold mb-3">View Staff Schedule</h5>
        <form onSubmit={handleSearch} className="d-flex gap-2">
          <input 
            type="text" 
            className="form-control w-25" 
            placeholder="Enter Staff ID (e.g., S01)" 
            value={staffId}
            onChange={(e) => setStaffId(e.target.value)}
          />
          <button type="submit" className="btn btn-info px-4 text-dark fw-bold">Search</button>
        </form>
      </div>

      {activeSearch ? (
        <StaffDashboardView staffId={activeSearch} />
      ) : (
        <div className="text-center py-5 text-muted">
          <i className="bi bi-search fs-1"></i>
          <p className="mt-2">Enter a Staff ID to view their weekly timetable.</p>
        </div>
      )}
    </div>
  );
};

export default AdminStaffView;