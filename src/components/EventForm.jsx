import { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { useEvents } from '../EventsContext';
import './EventForm.css';

const EventForm = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { events, addEvent, updateEvent } = useEvents();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: location.state?.date || '',
    time: ''
  });

  useEffect(() => {
    if (id) {
      const event = events.find(e => e.id === id);
      if (event) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setFormData(event);
      }
    }
  }, [id, events]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (id) {
      updateEvent(id, formData);
    } else {
      addEvent(formData);
    }
    navigate('/');
  };

  return (
    <div className="event-form">
      <h2>{id ? 'Edit Event' : 'New Event'}</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Title:
          <input type="text" name="title" value={formData.title} onChange={handleChange} required />
        </label>
        <label>
          Description:
          <textarea name="description" value={formData.description} onChange={handleChange} />
        </label>
        <label>
          Date:
          <input type="date" name="date" value={formData.date} onChange={handleChange} required />
        </label>
        <label>
          Time:
          <input type="time" name="time" value={formData.time} onChange={handleChange} />
        </label>
        <button type="submit">{id ? 'Update' : 'Create'} Event</button>
      </form>
      <button onClick={() => navigate('/calendar')}>Cancel</button>
    </div>
  );
};

export default EventForm;