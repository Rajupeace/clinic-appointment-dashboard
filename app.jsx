import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { countStatuses, demo, restoreDemo, serializeDemo, statuses, storageKey, updateStatus } from './appointments.js';
import './style.css';

function loadDemo() {
  try { return restoreDemo(localStorage.getItem(storageKey)); }
  catch { return demo; }
}

function App() {
  const [appointments, setAppointments] = useState(loadDemo);
  const [notice, setNotice] = useState('');
  const counts = countStatuses(appointments);

  function save(next, message) {
    setAppointments(next);
    try {
      localStorage.setItem(storageKey, serializeDemo(next));
      setNotice(message);
    } catch {
      setNotice('Updated for this session only. Browser storage is unavailable.');
    }
  }

  return (
    <main>
      <header>
        <p className="eyebrow">SRIVORATECH · DEMO ONLY</p>
        <h1>Today’s appointments</h1>
        <p className="intro">See who is scheduled, checked in, waiting, or done. All appointments shown are fictional.</p>
      </header>
      <section className="summary" aria-label="Appointment counts">
        {statuses.map(status => <article key={status}><h2>{counts[status]}</h2><p>{status}</p></article>)}
      </section>
      <section className="queue" aria-labelledby="queue-title">
        <div className="queue-header">
          <h2 id="queue-title">Appointment queue</h2>
          <button type="button" onClick={() => save(demo, 'Demo reset.')}>Reset demo</button>
        </div>
        <ul>
          {appointments.map(item => (
            <li key={item.id}>
              <div><strong>{item.id}</strong><span>{item.time}</span></div>
              <label><span className="sr-only">Status for {item.id}</span>
                <select value={item.status} onChange={event => save(
                  updateStatus(appointments, item.id, event.target.value),
                  item.id + ' updated.',
                )}>
                  {statuses.map(status => <option key={status} value={status}>{status}</option>)}
                </select>
              </label>
            </li>
          ))}
        </ul>
        <p className="notice" role="status">{notice}</p>
      </section>
      <footer>Prototype only. Do not enter or use real patient information.</footer>
    </main>
  );
}
createRoot(document.getElementById('root')).render(<App />);
