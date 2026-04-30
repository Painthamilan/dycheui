import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminLiveDashboard = () => {
  const [timetable, setTimetable] = useState([]);
  const [halls, setHalls] = useState([]); 
  const [loading, setLoading] = useState(true);

  const timeMapping = {
    1: "07:30-08:30", 2: "08:30-09:30", 3: "09:30-10:30",
    4: "10:30-11:30", 5: "11:30-12:30", 6: "12:30-13:30",
    7: "13:30-14:30", 8: "14:30-15:30", 9: "15:30-16:30", 10: "16:30-17:30"
  };

  const slotIds = Object.keys(timeMapping).map(Number);
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const hallRes = await axios.get('http://localhost:8080/api/halls');
        const hallList = hallRes.data.map(h => h.hallId || h.id); 
        setHalls(hallList);

        const timetableRes = await axios.get('http://localhost:8080/api/v1/timetable/all');
        const sessionsToday = timetableRes.data[today] || [];
        setTimetable(sessionsToday);
        setLoading(false);
      } catch (err) {
        console.error("Admin Data Fetch Error:", err);
        setLoading(false);
      }
    };
    fetchData();
  }, [today]);

  const renderCell = (hallId, currentSlotId) => {
    const session = timetable.find(s => 
      String(s.hallId) === String(hallId) && s.slotId.includes(currentSlotId)
    );

    if (session) {
      const isFirstSlot = Math.min(...session.slotId) === currentSlotId;
      if (isFirstSlot) {
        return (
          <td key={hallId + currentSlotId} rowSpan={session.slotId.length} className="p-1 align-middle border-0">
            <div className="rounded p-1 shadow-sm text-center" 
                 style={{ 
                   backgroundColor: '#00d2ff', 
                   border: '1px solid #00b8e6', 
                   minHeight: '60px', // Reduced height
                   display: 'flex',
                   flexDirection: 'column',
                   justifyContent: 'center'
                 }}>
              <div className="fw-bold text-dark" style={{ fontSize: '0.7rem', lineHeight: '1' }}>{session.subject}</div>
              <div className="text-dark extra-small" style={{ fontSize: '0.6rem' }}>B: {session.batches?.join(",")}</div>
              <div className="mt-1 py-0 px-1 rounded bg-warning text-dark fw-bold" style={{ fontSize: '0.6rem' }}>
                {session.staffs?.join(",")}
              </div>
            </div>
          </td>
        );
      }
      return null;
    }
    return <td key={hallId + currentSlotId} className="border" style={{ backgroundColor: '#fafafa' }}></td>;
  };

  if (loading) return <div className="text-center mt-5 small">Loading Compact View...</div>;

  return (
    <div className="animate-fade-in px-2">
      <div className="card shadow-sm border-0 mb-3" style={{ borderLeft: '5px solid #dc3545' }}>
        <div className="card-body bg-white rounded d-flex justify-content-between align-items-center py-2">
          <div>
            <h3 className="mb-0 fw-bold text-dark" style={{ fontSize: '1rem' }}>LIVE: {today.toUpperCase()}</h3>
          </div>
          <span className="badge bg-dark" style={{ fontSize: '0.65rem' }}>COMPACT</span>
        </div>
      </div>
      
      <div className="table-responsive shadow-sm rounded" style={{ border: '1px solid #00d2ff', overflowX: 'auto' }}>
        <table className="table table-bordered mb-0" 
               style={{ 
                 minWidth: '600px', // Reduced from 1000px
                 tableLayout: 'fixed',
                 fontSize: '0.7rem' // Global smaller font
               }}>
          <thead className="text-center">
            <tr style={{ backgroundColor: '#00d2ff', borderBottom: '3px solid #00b8e6', color: '#000' }}>
              <th className="py-2 fw-bold" style={{ width: '80px' }}>TIME</th>
              {halls.map(hall => (
                <th key={hall} className="py-2 fw-bold text-uppercase">{hall}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {slotIds.map(id => (
              <tr key={id} style={{ height: '50px' }}> {/* Reduced from 85px */}
                <td className="text-center fw-bold bg-light align-middle border text-muted" style={{ fontSize: '0.65rem' }}>
                  {timeMapping[id]}
                </td>
                {halls.map(hall => renderCell(hall, id))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminLiveDashboard;