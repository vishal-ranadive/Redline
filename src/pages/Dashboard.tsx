
import { selectUser, selectPermissions } from '../features/auth/selectors';
import { logout } from '../features/auth/authSlice';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hook';

export default function Dashboard() {
  const user = useAppSelector(selectUser);
  const perms = useAppSelector(selectPermissions);
  const dispatch = useAppDispatch();

  return (
    <div style={{ padding: 24 }}>
      <h1>Dashboard</h1>
      <p>Welcome {user?.name ?? user?.email ?? 'User'}!</p>

      <h3>Your permissions</h3>
      <ul>
        {perms.map((p:any) => <li key={p}>{p}</li>)}
      </ul>

      <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
        <Link to="/admin">Go to Admin (needs ADMIN_PANEL)</Link>
        <button onClick={() => dispatch(logout())}>Logout</button>
      </div>
    </div>
  );
}