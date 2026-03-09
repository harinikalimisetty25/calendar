import { useState } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday, addMonths, subMonths } from 'date-fns';
import { Link } from 'react-router-dom';
import { useEvents } from '../EventsContext';
import './Calendar.css';

const Calendar = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const { events } = useEvents();

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const getEventsForDay = (day) => {
    return events.filter(event => format(new Date(event.date), 'yyyy-MM-dd') === format(day, 'yyyy-MM-dd'));
  };

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  const handleKeyDown = (e, action) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      action();
    }
  };

  return (
    <div className="calendar" role="grid" aria-label="Calendar">
      <div className="calendar-header">
        <button 
          onClick={prevMonth} 
          onKeyDown={(e) => handleKeyDown(e, prevMonth)}
          aria-label="Previous month"
        >
          &lt;
        </button>
        <h2>{format(currentMonth, 'MMMM yyyy')}</h2>
        <button 
          onClick={nextMonth} 
          onKeyDown={(e) => handleKeyDown(e, nextMonth)}
          aria-label="Next month"
        >
          &gt;
        </button>
      </div>
      <div className="calendar-grid">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="calendar-day-header" role="columnheader">{day}</div>
        ))}
        {days.map(day => (
          <Link
            key={day}
            to={`/day/${format(day, 'yyyy-MM-dd')}`}
            className={`calendar-day ${isToday(day) ? 'today' : ''} ${!isSameMonth(day, currentMonth) ? 'other-month' : ''}`}
            role="gridcell"
            aria-label={`${format(day, 'EEEE, MMMM d, yyyy')}. ${getEventsForDay(day).length} events`}
            tabIndex={0}
          >
            <div className="day-number">{format(day, 'd')}</div>
            <div className="day-events">
              {getEventsForDay(day).slice(0, 2).map(event => (
                <div key={event.id} className="event-preview">{event.title}</div>
              ))}
              {getEventsForDay(day).length > 2 && <div className="more-events">+{getEventsForDay(day).length - 2} more</div>}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Calendar;