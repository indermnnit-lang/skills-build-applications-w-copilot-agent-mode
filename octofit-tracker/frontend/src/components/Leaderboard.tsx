import { CapabilityCard } from './CapabilityCard.js';
import { getJson } from '../api/client.js';
import { useEffect, useState } from 'react';

type Entry = { teamName: string; totalPoints: number; rank: number };

export default function Leaderboard() {
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    getJson<{ leaderboard: Entry[] }>('/api/leaderboard')
      .then((data) => setEntries(data.leaderboard))
      .catch((cause: Error) => setError(cause.message));
  }, []);
  return (
    <CapabilityCard title="Leaderboard" description="Compare team point totals." loading={entries === null && !error} error={error}>
      {entries && (entries.length === 0
        ? <p>No leaderboard rankings found.</p>
        : <ol>{entries.map((entry) => <li key={entry.teamName}>{entry.teamName}: {entry.totalPoints} points</li>)}</ol>)}
    </CapabilityCard>
  );
}
