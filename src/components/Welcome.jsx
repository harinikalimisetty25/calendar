import { Link } from 'react-router-dom';
import './Welcome.css';

const Welcome = () => {
  return (
    <div className="welcome">
      <h1>Welcome to Event Scheduler</h1>
      <p>Manage your events with ease. View your calendar, add new events, and stay organized.</p>
      <div className="welcome-actions">
        <Link to="/calendar" className="btn-primary">View Calendar</Link>
        <Link to="/event/new" className="btn-secondary">Add New Event</Link>
      </div>
    </div>
  );
};

export default Welcome;