import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const StudentDashboard = () => {
  const { batchId } = useParams();
  const [timetable, setTimetable] = useState([]);

  // Mapping your slot IDs to the SLIIT-style time blocks
  const timeMapping = {
    1: "07:30 - 08:30",
    2: "08:30 - 09:30",
    3: "09:30 - 10:30",
    4: "10:30 - 11:30",
    5: "11:30 - 12:30",
    6: "12:30 - 13:30",
    7: "13:30 - 14:30",
    8: "14:30 - 15:30",
    9: "15:30 - 16:30",
    10: "16:30 - 17:30"
  };

  const slotIds = Object.keys(timeMapping).map(Number); 
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  useEffect(() => {
    axios.get(`http://localhost:8080/api/v1/timetable/batch/${batchId}`)
      .then(res => {
        // If the data is an object { monday: [...], tuesday: [...] }
        if (res.data && !Array.isArray(res.data)) {
          const flatData = Object.keys(res.data).flatMap(dayName => 
            res.data[dayName].map(session => ({ 
              ...session, 
              day: dayName // Injecting day name so we can filter by it later
            }))
          );
          setTimetable(flatData);
        } else {
          setTimetable(res.data || []);
        }
      })
      .catch(err => console.error("API Error:", err));
  }, [batchId]);

  const renderCell = (day, currentSlotId) => {
  const session = timetable.find(s => {
    const isCorrectDay = s.day?.toLowerCase() === day.toLowerCase();
    const hasSlot = s.slotId && s.slotId.includes(currentSlotId);
    return isCorrectDay && hasSlot;
  });

  if (session) {
    // Finds the smallest number in the slotId array to determine if this is the start
    const isFirstSlot = Math.min(...session.slotId) === currentSlotId;

    if (isFirstSlot) {
      // rowSpan will be 3 for Monday (SF Theory) and 2 for Tuesday (SF Practical)
      const rowSpanCount = session.slotId.length;
      
      return (
        <td key={day + currentSlotId} rowSpan={rowSpanCount} className="p-2 align-middle border">
          <div className="rounded p-2 shadow-sm text-center" style={{ backgroundColor: '#00d2ff', minHeight: '80px' }}>
            <div className="fw-bold text-dark mb-1" style={{ fontSize: '0.85rem' }}>
              {session.subject}
            </div>
            {/* UPDATED FIELD NAME BELOW */}
            <div className="badge bg-warning text-dark w-100 py-2 shadow-sm" style={{ fontSize: '0.75rem' }}>
              Hall: {session.hallId || "TBA"} 
            </div>
          </div>
        </td>
      );
    }
    return null; 
  }

  return <td key={day + currentSlotId} className="border"></td>;
};

  return (
    <div className="container-fluid mt-4">
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body bg-white rounded">
          <h3 className="text-center mb-0 fw-bold">TIMETABLE - BATCH {batchId}</h3>
        </div>
      </div>
      
      <div className="table-responsive shadow-lg rounded">
        <table className="table table-bordered mb-0" style={{ tableLayout: 'fixed', border: '2px solid #dee2e6' }}>
          <thead className="table-dark text-center">
            <tr>
              <th style={{ width: '140px', verticalAlign: 'middle' }}>TIME</th>
              {days.map(day => <th key={day} className="py-3">{day.toUpperCase()}</th>)}
            </tr>
          </thead>
          <tbody>
            {slotIds.map(id => (
              <tr key={id} style={{ height: '70px' }}>
                <td className="text-center fw-bold bg-light align-middle border">
                  {timeMapping[id]}
                </td>
                {days.map(day => renderCell(day, id))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentDashboard;