import React from 'react';
import { UserProfile } from './components/UserProfile';

export const App = () => {
  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 640, margin: '2rem auto' }}>
      <h1>Prompt & Context Demo</h1>
      <p>Frontend and backend are running locally.</p>
      <UserProfile userId={1} />
    </main>
  );
};
