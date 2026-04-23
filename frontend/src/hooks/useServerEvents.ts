import { useEffect, useMemo, useState } from 'react';

export type HeartbeatEvent = {
  message: string;
  heartbeat: number;
  emitted_at: string;
};

type ConnectionState = 'connecting' | 'open' | 'error';

export function useServerEvents(path = 'http://localhost:5001/listen') {
  const [connectionState, setConnectionState] = useState<ConnectionState>('connecting');
  const [latestEvent, setLatestEvent] = useState<HeartbeatEvent | null>(null);
  const [events, setEvents] = useState<HeartbeatEvent[]>([]);

  useEffect(() => {
    const source = new EventSource(path);

    source.onopen = () => setConnectionState('open');

    source.onerror = () => {
      setConnectionState('error');
    };

    source.onmessage = (rawEvent) => {
      try {
        const parsed = JSON.parse(rawEvent.data) as HeartbeatEvent;
        setLatestEvent(parsed);
        setEvents((prev) => [parsed, ...prev].slice(0, 20));
      } catch {
        // Ignore malformed events to keep the stream alive.
      }
    };

    return () => {
      source.close();
    };
  }, [path]);

  const isConnected = useMemo(() => connectionState === 'open', [connectionState]);

  return { connectionState, isConnected, latestEvent, events };
}
