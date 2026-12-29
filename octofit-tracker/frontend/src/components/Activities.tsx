import { CapabilityCard } from './CapabilityCard.js';
import { getJson } from '../api/client.js';
import { useEffect, useState } from 'react';

type Activity = { type: string; minutes?: number; points?: number };

export default function Activities() {
  const [activities, setActivities] = useState<Activity[] | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    getJson<{ activities: Activity[] }>('/api/activities')
      .then((data) => setActivities(data.activities))
      .catch((cause: Error) => setError(cause.message));
  }, []);
  return (
    <CapabilityCard title="Activities" description="Track student activity minutes and points." loading={activities === null && !error} error={error}>
      {activities && (activities.length === 0
        ? <p>No activities found.</p>
        : <ul>{activities.map((activity, index) => <li key={index}>{activity.type} - {activity.minutes ?? 0} minutes, {activity.points ?? 0} points</li>)}</ul>)}
    </CapabilityCard>
  );
}
