import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const LoginPage = () => {
  const [role, setRole] = useState('student');
  const [batches, setBatches] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [staffId, setStaffId] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (role === 'student') {
      axios.get('http://localhost:8080/api/batches')
        .then(res => {
          setBatches(res.data);
          // Auto-select the first batch if available
          if (res.data.length > 0) setSelectedId(res.data[0].id);
        })
        .catch(err => console.error("Error fetching batches:", err));
    }
  }, [role]);

  const handleLogin = (e) => {
    e.preventDefault();

    if (role === 'student') {
      if (!selectedId) return alert("Please select a batch");
      navigate(`/student/${selectedId}`);
    } else if (role === 'staff') {
      if (!staffId) return alert("Please enter Staff ID");
      navigate(`/staff/${staffId}`);
    } else {
      navigate('/admin');
    }
  };

  return (
    <div className="container mt-5">
      <div className="card mx-auto shadow border-0" style={{ maxWidth: '400px' }}>
        <div className="card-header bg-primary text-white text-center py-3">
          <h4 className="mb-0">Dynamic Scheduler</h4>
        </div>
        <div className="card-body p-4">
          <form onSubmit={handleLogin}>
            
            <div className="mb-3">
              <label className="form-label fw-bold">Login As</label>
              <select 
                className="form-select" 
                value={role} 
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="student">Student</option>
                <option value="staff">Staff</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            {role === 'student' && (
              <div className="mb-4">
                <label className="form-label fw-bold">Select Your Batch</label>
                <select 
                  className="form-select" 
                  value={selectedId} 
                  onChange={(e) => setSelectedId(e.target.value)}
                >
                  <option value="">-- Choose Batch --</option>
                  {batches.map((batch) => (
                    <option key={batch.id} value={batch.id}>
                      {batch.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {role === 'staff' && (
              <div className="mb-4">
                <label className="form-label fw-bold">Staff ID</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="e.g. S101"
                  value={staffId}
                  onChange={(e) => setStaffId(e.target.value)}
                />
              </div>
            )}

            {role === 'admin' && (
              <div className="alert alert-light border mb-4">
                Proceed to management dashboard.
              </div>
            )}

            <button type="submit" className="btn btn-primary w-100 py-2 fw-bold">
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;