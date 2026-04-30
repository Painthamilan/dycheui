import React, { useState } from 'react';
import axios from 'axios';

const AdminDataManagement = () => {
  const [selectedType, setSelectedType] = useState('Staff');
  const [status, setStatus] = useState({ msg: '', type: '' });

  const categories = [
    { name: 'Staff', icon: 'bi-people-fill', color: '#00d2ff' },
    { name: 'Batch', icon: 'bi-mortarboard-fill', color: '#ffc107' },
    { name: 'Module', icon: 'bi-book-half', color: '#28a745' },
    { name: 'User', icon: 'bi-person-badge-fill', color: '#dc3545' }
  ];

  return (
    <div className="container-fluid">
      <h3 className="fw-bold mb-4">Database Resource Management</h3>
      
      {/* Category Selection */}
      <div className="row mb-5">
        {categories.map((cat) => (
          <div className="col-md-3" key={cat.name}>
            <div 
              className={`card shadow-sm text-center p-4 border-0 cursor-pointer transition-all ${selectedType === cat.name ? 'border border-2 border-dark shadow-lg' : ''}`}
              style={{ borderTop: `6px solid ${cat.color}`, cursor: 'pointer' }}
              onClick={() => setSelectedType(cat.name)}
            >
              <i className={`bi ${cat.icon} fs-1`} style={{ color: cat.color }}></i>
              <h5 className="mt-3 fw-bold">{cat.name}s</h5>
              <small className="text-muted">Manage {cat.name} records</small>
            </div>
          </div>
        ))}
      </div>

      {/* Entry Form */}
      <div className="card shadow-sm border-0 p-5">
        <h4 className="fw-bold mb-4">Add/Update {selectedType}</h4>
        <form className="row g-4">
          <div className="col-md-6">
            <label className="form-label fw-bold">ID / Code</label>
            <input type="text" className="form-control py-2" placeholder={`e.g., ${selectedType === 'Staff' ? 'S01' : 'IT2010'}`} />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-bold">Full Name / Description</label>
            <input type="text" className="form-control py-2" placeholder={`Enter ${selectedType} details`} />
          </div>
          {selectedType === 'User' && (
            <div className="col-md-6">
              <label className="form-label fw-bold">Role</label>
              <select className="form-select py-2">
                <option>Student</option>
                <option>Staff</option>
                <option>Admin</option>
              </select>
            </div>
          )}
          <div className="col-12 mt-4">
            <button type="button" className="btn btn-success px-5 py-2 fw-bold shadow-sm">
              <i className="bi bi-save me-2"></i> Save to Database
            </button>
            <button type="button" className="btn btn-outline-secondary px-5 py-2 ms-3 fw-bold">
              Clear Form
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminDataManagement;