import { Link } from 'react-router-dom';

export default function Forbidden() {
  return (
    <div style={{ padding: 24 }}>
      <h1>403 — Forbidden</h1>
      <p>You don’t have permission to view this page.</p>
      <Link to="/">Back to home</Link>
    </div>
  );
}