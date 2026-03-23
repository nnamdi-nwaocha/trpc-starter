'use client';

import { useEffect, useState } from 'react';

type User = {
  id: string;
  name: string;
};

export default function Home() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    fetch('http://localhost:3000/users/1')
      .then((res) => res.json() as Promise<User>)
      .then((data) => setUser(data));
  }, []);

  if (!user) return <p>Loading...</p>;

  return (
    <div style={{ padding: '2rem' }}>
      <h1>{user.name}</h1>
    </div>
  );
}
