import { createContext, useContext, useState, useEffect } from 'react';

const EventsContext = createContext(); // eslint-disable-line react-refresh/only-export-components

export const useEvents = () => useContext(EventsContext);

const getInitialEvents = () => {
  const storedEvents = localStorage.getItem('events');
  return storedEvents ? JSON.parse(storedEvents) : [];
};

export const EventsProvider = ({ children }) => {
  const [events, setEvents] = useState(getInitialEvents);
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('isLoggedIn') === 'true');

  useEffect(() => {
    localStorage.setItem('events', JSON.stringify(events));
  }, [events]);

  const login = () => {
    localStorage.setItem('isLoggedIn', 'true');
    setIsLoggedIn(true);
  };

  const logout = () => {
    localStorage.removeItem('isLoggedIn');
    setIsLoggedIn(false);
  };

  const addEvent = (event) => {
    setEvents(prev => [...prev, { ...event, id: Date.now().toString() }]);
  };

  const updateEvent = (id, updatedEvent) => {
    setEvents(prev => prev.map(e => e.id === id ? { ...e, ...updatedEvent } : e));
  };

  const deleteEvent = (id) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  };

  return (
    <EventsContext.Provider value={{ 
      events, 
      addEvent, 
      updateEvent, 
      deleteEvent,
      isLoggedIn,
      login,
      logout
    }}>
      {children}
    </EventsContext.Provider>
  );
};