import { Routes, Route, Link, Navigate } from 'react-router-dom';
import { EventsProvider, useEvents } from './EventsContext';
import Login from './components/Login';
import Welcome from './components/Welcome';
import Calendar from './components/Calendar';
import DayView from './components/DayView';
import EventForm from './components/EventForm';
import EventDetails from './components/EventDetails';
import './App.css';

function AppContent() {
  const { isLoggedIn, logout } = useEvents();

  if (!isLoggedIn) {
    return <Login />;
  }

  return (
    <div className="app">
      <header>
        <h1>Event Scheduler</h1>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/calendar">Calendar</Link>
          <Link to="/event/new">New Event</Link>
          <button onClick={logout} className="logout-btn">Logout</button>
        </nav>
      </header>
      <div className="app-content">
        <aside className="sidebar">
          <nav>
            <Link to="/">Home</Link>
            <Link to="/calendar">Calendar</Link>
            <Link to={`/day/${new Date().toISOString().split('T')[0]}`}>Today</Link>
            <Link to="/event/new">New Event</Link>
          </nav>
        </aside>
        <main>
          <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/day/:date" element={<DayView />} />
            <Route path="/event/new" element={<EventForm />} />
            <Route path="/event/edit/:id" element={<EventForm />} />
            <Route path="/event/:id" element={<EventDetails />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <EventsProvider>
      <AppContent />
    </EventsProvider>
  );
}

export default App;
