import { useState } from 'react';

export default function TrackingPage() {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const times = ['Morning', 'Afternoon', 'Evening'];

  const [medications, setMedications] = useState(
    times.map(() => days.map(() => ({ before: [], after: [] })))
  );

  const [newMed, setNewMed] = useState('');
  const [currentCell, setCurrentCell] = useState({ time: -1, day: -1, timing: 'before' });
  const [checkedMeds, setCheckedMeds] = useState(new Set());

  const [appointments, setAppointments] = useState([]);

  const addMedication = (e) => {
    e.preventDefault();
    if (!newMed.trim()) return;

    const updated = [...medications];
    updated[currentCell.time][currentCell.day][currentCell.timing].push(newMed);
    setMedications(updated);
    setNewMed('');
  };

  const removeMedication = (timeIndex, dayIndex, timing, medIndex) => {
    const updated = [...medications];
    updated[timeIndex][dayIndex][timing].splice(medIndex, 1);
    setMedications(updated);
  };

  const toggleChecklist = (medKey) => {
    setCheckedMeds((prev) => {
      const updated = new Set(prev);
      updated.has(medKey) ? updated.delete(medKey) : updated.add(medKey);
      return updated;
    });
  };

  const addAppointment = () => {
    setAppointments([...appointments, { prevDate: '', nextDate: '', doctor: '', notes: '' }]);
  };

  const updateAppointment = (index, field, value) => {
    const updatedAppointments = [...appointments];
    updatedAppointments[index][field] = value;
    setAppointments(updatedAppointments);
  };

  const removeAppointment = (index) => {
    setAppointments(appointments.filter((_, i) => i !== index));
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.titleBar}>
        <h1 style={styles.title}>🩺 Prescription Tracker</h1>
      </div>
      <div style={styles.tableContainer}>
        <table style={styles.medicationTable}>
          <thead>
            <tr>
              <th style={styles.timeHeader}>Time</th>
              {days.map(day => <th key={day} style={styles.tableHeader}>{day}</th>)}
            </tr>
          </thead>
          <tbody>
            {times.map((time, timeIndex) => (
              ["before", "after"].map(timing => (
                <tr key={`${time}-${timing}`}>
                  <td style={styles.timeHeader}>{time} ({timing === "before" ? "Before Food" : "After Food"})</td>
                  {days.map((_, dayIndex) => (
                    <td key={`${dayIndex}-${timing}`} style={styles.cell}>
                      <div>
                        {medications[timeIndex][dayIndex][timing].map((med, medIndex) => (
                          <div key={medIndex} style={styles.medItem}>
                            {med}
                            <button
                              style={{ ...styles.checkButton, background: checkedMeds.has(`${timeIndex}-${dayIndex}-${timing}-${medIndex}`) ? '#002D62' : '#ddd' }}
                              onClick={() => toggleChecklist(`${timeIndex}-${dayIndex}-${timing}-${medIndex}`)}
                            >✔</button>
                            <button
                              style={styles.removeButton}
                              onClick={() => removeMedication(timeIndex, dayIndex, timing, medIndex)}
                            >×</button>
                          </div>
                        ))}
                      </div>
                      {currentCell.time === timeIndex && currentCell.day === dayIndex && currentCell.timing === timing ? (
                        <form onSubmit={addMedication} style={styles.form}>
                          <input
                            value={newMed}
                            onChange={(e) => setNewMed(e.target.value)}
                            placeholder="Medication name"
                            style={styles.input}
                          />
                          <button type="submit" style={styles.addButton}>Add</button>
                        </form>
                      ) : (
                        <button
                          style={styles.addButton}
                          onClick={() => setCurrentCell({ time: timeIndex, day: dayIndex, timing })}
                        >Add</button>
                      )}
                    </td>
                  ))}
                </tr>
              ))
            ))}
          </tbody>
        </table>
      </div>

      {/* Appointment Section */}
      <div style={styles.appointmentContainer}>
        <h2>📅 Doctor Appointments</h2>
        <button onClick={addAppointment} style={styles.addButton}>➕ Add Appointment</button>
        {appointments.map((appointment, index) => (
          <div key={index} style={styles.appointmentCard}>
            <input
              type="date"
              value={appointment.prevDate}
              onChange={(e) => updateAppointment(index, 'prevDate', e.target.value)}
              style={styles.dateInput}
            />
            <input
              type="date"
              value={appointment.nextDate}
              onChange={(e) => updateAppointment(index, 'nextDate', e.target.value)}
              style={styles.dateInput}
            />
            <input
              type="text"
              placeholder="Doctor's Name"
              value={appointment.doctor}
              onChange={(e) => updateAppointment(index, 'doctor', e.target.value)}
              style={styles.textInput}
            />
            <textarea
              placeholder="Notes"
              value={appointment.notes}
              onChange={(e) => updateAppointment(index, 'notes', e.target.value)}
              style={styles.notesInput}
            />
            <button onClick={() => removeAppointment(index)} style={styles.removeButton}>×</button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  pageContainer: { width: '100vw', minHeight: '100vh', background: '#f5f8fa', display: 'flex', flexDirection: 'column', alignItems: 'center' },
  titleBar: { width: '100%', background: 'linear-gradient(to right, #2c3e50, #4ca1af)', padding: '20px 0', textAlign: 'center' },
  title: { color: 'white', fontSize: '28px', fontWeight: 'bold', letterSpacing: '1px' },
  tableContainer: { width: '90%', marginTop: '20px', overflowX: 'auto' },
  medicationTable: { width: '100%', borderCollapse: 'collapse', boxShadow: '0 5px 15px rgba(0,0,0,0.1)', background: 'white' },
  tableHeader: { background: '#2c3e50', color: 'white', padding: '12px', fontSize: '16px', fontWeight: 'bold' },
  timeHeader: { background: '#4ca1af', color: 'white', fontSize: '16px', fontWeight: 'bold', padding: '12px' },
  cell: { padding: '10px', border: '1px solid #ddd', textAlign: 'center', minWidth: '120px' },
  medItem: { display: 'flex', alignItems: 'center', gap: '8px', background: '#eef', padding: '5px', borderRadius: '5px', marginBottom: '5px' },
  addButton: { background: '#28a745', color: 'white', border: 'none', padding: '6px 12px', cursor: 'pointer', fontSize: '14px', borderRadius: '6px' },
  removeButton: { background: '#d9534f', color: 'white', border: 'none', padding: '5px', cursor: 'pointer', fontSize: '14px', borderRadius: '50%' },
  checkButton: { border: 'none', padding: '5px', cursor: 'pointer', fontSize: '14px', borderRadius: '50%' },
  appointmentContainer: { width: '90%', marginTop: '20px', padding: '20px', background: 'white', boxShadow: '0 5px 15px rgba(0,0,0,0.1)' },
  appointmentCard: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '10px' },
  dateInput: { padding: '8px', borderRadius: '5px', border: '1px solid #ccc' },
  textInput: { padding: '8px', flexGrow: 1, borderRadius: '5px', border: '1px solid #ccc' },
  notesInput: { padding: '8px', width: '100%', borderRadius: '5px', border: '1px solid #ccc', minHeight: '60px' }
};
