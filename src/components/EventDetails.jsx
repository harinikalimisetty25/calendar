import { useParams, Link, useNavigate } from 'react-router-dom';
import { format, parseISO } from 'date-fns';
import { useEvents } from '../EventsContext';
import './EventDetails.css';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events, deleteEvent } = useEvents();
  const event = events.find(e => e.id === id);

  if (!event) {
    return <div>Event not found.</div>;
  }

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      deleteEvent(id);
      navigate('/');
    }
  };

  return (
    <div className="event-details">
      <h2>{event.title}</h2>
      <p><strong>Date:</strong> {format(parseISO(event.date), 'EEEE, MMMM d, yyyy')}</p>
      <p><strong>Time:</strong> {event.time || 'All day'}</p>
      <p><strong>Description:</strong> {event.description}</p>
      <div className="actions">
        <Link to={`/event/edit/${id}`}>Edit</Link>
        <button onClick={handleDelete}>Delete</button>
        <Link to="/calendar">Back to Calendar</Link>
      </div>
    </div>
  );
};

export default EventDetails;