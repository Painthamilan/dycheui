import React, { useEffect, useState } from 'react';
import axios from 'axios';

const TimetableTable = ({ type, id }) => {
  const [timetable, setTimetable] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    
    // Dynamically choose endpoint: /api/timetable/batch/201 or /api/timetable/staff/S01
    const endpoint = `http://localhost:8080/api/timetable/${type}/${id}`;
    
    axios.get(endpoint)
      .then(res => {
        setTimetable(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching data:", err);
        setLoading(false);
      });
  }, [type, id]);

  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];

  if (loading) return <div className="text-center p-5"><h5>Loading Timetable...</h5></div>;

  return (
    <div className="table-responsive shadow-sm">
      <table className="table table-bordered align-middle">
        <thead className="table-primary text-center">
          <tr>
            <th style={{ width: '15%' }}>Time</th>
            {days.map(day => <th key={day}>{day.toUpperCase()}</th>)}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="text-center fw-bold">08:30 - 11:30</td>
            {days.map(day => (
              <td key={day} style={{ minHeight: '100px', verticalAlign: 'top' }}>
                {timetable && timetable[day]?.length > 0 ? (
                  timetable[day].map((slot, index) => (
                    <div key={index} className="p-2 mb-2 border-start border-4 border-primary bg-light rounded">
                      <div className="fw-bold text-dark">{slot.subject}</div>
                      <div className="d-flex justify-content-between align-items-center mt-1">
                        <small className="text-muted">Staff: {slot.staffs?.join(', ')}</small>
                        <span className="badge bg-orange text-white" style={{backgroundColor: '#fd7e14'}}>
                           {slot.hallId}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center text-muted small mt-2">Free</div>
                )}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default TimetableTable;