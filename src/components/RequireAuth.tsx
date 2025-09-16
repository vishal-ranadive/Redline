// src\components\RequireAuth.tsx
import { Navigate, Outlet, useLocation } from 'react-router-dom';

import { selectIsAuthenticated } from '../features/auth/selectors';
import { useAppSelector } from '../app/hook';

export default function RequireAuth() {
  const isAuthed = useAppSelector(selectIsAuthenticated);
  const location = useLocation();

  if (!isAuthed) {
    return <Navigate to="/" replace state={{ from: location }} />;
  }
  return <Outlet />;
}