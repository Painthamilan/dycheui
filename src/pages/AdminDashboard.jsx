import React, { useState } from 'react';
import AdminLiveDashboard from './AdminLiveDashboard';
import AdminStaffView from './AdminStaffView';
import AdminBatchView from './AdminBatchView';
import AdminDataManagement from './AdminDataManagement';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('live');

  const menuItems = [
    { id: 'live', label: 'Live Hall Status', icon: 'bi-broadcast', color: '#dc3545' },
    { id: 'staff', label: 'Staff Timetables', icon: 'bi-person-badge', color: '#00d2ff' },
    { id: 'batch', label: 'Batch Timetables', icon: 'bi-mortarboard', color: '#00d2ff' },
    { id: 'data', label: 'Database Management', icon: 'bi-database-fill-gear', color: '#ffc107' },
  ];

  return (
    <div className="d-flex" style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      {/* Sidebar */}
      <div className="bg-dark text-white p-3 shadow" style={{ width: '280px' }}>
        <div className="text-center mb-4 py-3 border-bottom border-secondary">
          <h4 className="fw-bold text-info mb-0">ADMIN PORTAL</h4>
          <small className="text-muted">Academic Management</small>
        </div>
        <ul className="nav nav-pills flex-column mb-auto">
          {menuItems.map((item) => (
            <li className="nav-item mb-2" key={item.id}>
              <button
                onClick={() => setActiveTab(item.id)}
                className={`nav-link w-100 text-start d-flex align-items-center gap-3 py-3 transition-all ${
                  activeTab === item.id ? 'active bg-info text-dark' : 'text-white'
                }`}
                style={{ borderRadius: '10px', border: 'none' }}
              >
                <i className={`bi ${item.icon} fs-5`}></i>
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Main Content Area */}
      <div className="flex-grow-1 overflow-auto">
        <div className="p-4">
          {activeTab === 'live' && <AdminLiveDashboard />}
          {activeTab === 'staff' && <AdminStaffView />}
          {activeTab === 'batch' && <AdminBatchView />}
          {activeTab === 'data' && <AdminDataManagement />}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;