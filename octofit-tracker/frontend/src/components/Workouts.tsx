import { CapabilityCard } from './CapabilityCard.js';
import { getJson } from '../api/client.js';
import { useEffect, useState } from 'react';

type Workout = { title: string; focus?: string; reason?: string };

export default function Workouts() {
  const [workouts, setWorkouts] = useState<Workout[] | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    getJson<{ suggestions: Workout[] }>('/api/workouts/suggestions/mona%40example.com')
      .then((data) => setWorkouts(data.suggestions))
      .catch((cause: Error) => setError(cause.message));
  }, []);
  return (
    <CapabilityCard title="Workout suggestions" description="Recommend workouts from activity patterns." loading={workouts === null && !error} error={error}>
      {workouts && (workouts.length === 0
        ? <p>No workout suggestions found.</p>
        : <ul>{workouts.map((workout, index) => <li key={index}>{workout.title}{workout.reason ? ` - ${workout.reason}` : ''}</li>)}</ul>)}
    </CapabilityCard>
  );
}
