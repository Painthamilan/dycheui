import React, { useEffect, useState } from 'react';
import axios from 'axios';

const StaffDashboardView = ({ staffId }) => {
  const [timetable, setTimetable] = useState([]);

  const timeMapping = {
    1: "07:30 - 08:30", 2: "08:30 - 09:30", 3: "09:30 - 10:30",
    4: "10:30 - 11:30", 5: "11:30 - 12:30", 6: "12:30 - 13:30",
    7: "13:30 - 14:30", 8: "14:30 - 15:30", 9: "15:30 - 16:30", 10: "16:30 - 17:30"
  };

  const slotIds = Object.keys(timeMapping).map(Number);
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  useEffect(() => {
    if (staffId) {
      axios.get(`http://localhost:8080/api/v1/timetable/staff/${staffId}`)
        .then(res => {
          // Flattening logic for grouped JSON
          if (res.data && !Array.isArray(res.data)) {
            const flatData = Object.keys(res.data).flatMap(dayName => 
              res.data[dayName].map(session => ({ ...session, day: dayName }))
            );
            setTimetable(flatData);
          } else {
            setTimetable(res.data || []);
          }
        })
        .catch(err => console.error("Staff API Error:", err));
    }
  }, [staffId]);

  const renderCell = (day, currentSlotId) => {
    const session = timetable.find(s => 
      s.day?.toLowerCase() === day.toLowerCase() && s.slotId?.includes(currentSlotId)
    );

    if (session) {
      const isFirstSlot = Math.min(...session.slotId) === currentSlotId;
      if (isFirstSlot) {
        return (
          <td key={day + currentSlotId} rowSpan={session.slotId.length} className="p-2 align-middle border-0">
            <div className="rounded p-2 shadow-sm text-center" style={{ backgroundColor: '#00d2ff', minHeight: '90px' }}>
              <div className="fw-bold text-dark mb-1" style={{ fontSize: '0.85rem' }}>{session.subject}</div>
              <div className="small text-dark mb-1">Batches: {session.batches?.join(", ")}</div>
              <div className="badge bg-warning text-dark w-100 py-2 shadow-sm" style={{ fontSize: '0.75rem' }}>
                Hall: {session.hallId}
              </div>
            </div>
          </td>
        );
      }
      return null;
    }
    return <td key={day + currentSlotId} className="border" style={{ backgroundColor: '#fafafa' }}></td>;
  };

  return (
    <div className="table-responsive shadow-lg rounded" style={{ border: '2px solid #00d2ff' }}>
      <table className="table table-bordered mb-0" style={{ minWidth: '900px', tableLayout: 'fixed' }}>
        <thead className="text-center">
          <tr style={{ backgroundColor: '#00d2ff', borderBottom: '5px solid #00b8e6', color: '#000' }}>
            <th className="py-3 fw-bold" style={{ width: '120px' }}>TIME</th>
            {days.map(day => <th key={day} className="py-3 fw-bold">{day.toUpperCase()}</th>)}
          </tr>
        </thead>
        <tbody>
          {slotIds.map(id => (
            <tr key={id} style={{ height: '80px' }}>
              <td className="text-center fw-bold bg-light align-middle border text-muted" style={{ fontSize: '0.75rem' }}>
                {timeMapping[id]}
              </td>
              {days.map(day => renderCell(day, id))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StaffDashboardView;