import { Navigate, Outlet } from 'react-router-dom';

import { selectPermissions } from '../features/auth/selectors';
import { useAppSelector } from '../app/hook';

type Props = {
  anyOf?: string[];
  allOf?: string[];
  redirectTo?: string;
};

export default function RequirePermission({ anyOf, allOf, redirectTo = '/forbidden' }: Props) {
  const userPerms = useAppSelector(selectPermissions);

  const hasAll = (allOf ?? []).every((p) => userPerms.includes(p));
  const hasAny = (anyOf ?? []).length === 0 || (anyOf ?? []).some((p) => userPerms.includes(p));

  const ok =
    (allOf && anyOf ? hasAll && hasAny
      : allOf ? hasAll
      : anyOf ? hasAny
      : true);

  if (!ok) return <Navigate to={redirectTo} replace />;
  return <Outlet />;
}