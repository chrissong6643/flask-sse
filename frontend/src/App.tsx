import { useServerEvents } from './hooks/useServerEvents';

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString();
}

export default function App() {
  const { connectionState, latestEvent, events } = useServerEvents('/listen');

  return (
    <main className="page">
      <section className="card">
        <h1>Flask SSE Dashboard</h1>
        <p className="subtitle">Live heartbeat feed from your Flask server</p>

        <div className="status-row">
          <span>Status</span>
          <strong className={`status status-${connectionState}`}>{connectionState}</strong>
        </div>

        {latestEvent ? (
          <div className="latest">
            <h2>Latest Update</h2>
            <p>
              #{latestEvent.heartbeat}: {latestEvent.message}
            </p>
            <p className="timestamp">{formatTime(latestEvent.emitted_at)}</p>
          </div>
        ) : (
          <p className="waiting">Waiting for the first heartbeat...</p>
        )}

        <h2>Recent Heartbeats</h2>
        <ul className="event-list">
          {events.map((event) => (
            <li key={`${event.heartbeat}-${event.emitted_at}`}>
              <span>#{event.heartbeat}</span>
              <span>{event.message}</span>
              <span>{formatTime(event.emitted_at)}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
