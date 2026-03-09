import { useParams, Link } from 'react-router-dom';
import { format, parseISO } from 'date-fns';
import { useEvents } from '../EventsContext';
import './DayView.css';

const DayView = () => {
  const { date } = useParams();
  const { events } = useEvents();
  const dayEvents = events.filter(event => event.date === date);

  return (
    <div className="day-view">
      <h2>{format(parseISO(date), 'EEEE, MMMM d, yyyy')}</h2>
      <Link to="/event/new" state={{ date }}>Add Event</Link>
      <div className="events-list">
        {dayEvents.length === 0 ? (
          <p>No events for this day.</p>
        ) : (
          dayEvents.map(event => (
            <div key={event.id} className="event-item">
              <h3>{event.title}</h3>
              <p>{event.time} - {event.description}</p>
              <Link to={`/event/${event.id}`}>View Details</Link>
              <Link to={`/event/edit/${event.id}`}>Edit</Link>
            </div>
          ))
        )}
      </div>
      <Link to="/calendar">Back to Calendar</Link>
    </div>
  );
};

export default DayView;