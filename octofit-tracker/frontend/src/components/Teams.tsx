import { CapabilityCard } from './CapabilityCard.js';
import { getJson } from '../api/client.js';
import { useEffect, useState } from 'react';

type Team = { name: string; mascot?: string; members?: string[] };

export default function Teams() {
  const [teams, setTeams] = useState<Team[] | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    getJson<{ teams: Team[] }>('/api/teams')
      .then((data) => setTeams(data.teams))
      .catch((cause: Error) => setError(cause.message));
  }, []);
  return (
    <CapabilityCard title="Teams" description="Manage teams and members." loading={teams === null && !error} error={error}>
      {teams && (teams.length === 0
        ? <p>No teams found.</p>
        : <ul>{teams.map((team, index) => <li key={index}>{team.name}{team.mascot ? ` - ${team.mascot}` : ''}</li>)}</ul>)}
    </CapabilityCard>
  );
}
