import { Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { kitRecoveryPath } from '../../lib/kit-recovery';

interface Props {
  children: ReactNode;
  storageKey?: string;
  redirectTo?: string;
}

export default function ProtectedRoute({
  children,
  storageKey = 'pro-prompts-jwt',
  redirectTo = '/pro-prompts-ebook',
}: Props) {
  const { isAuthenticated } = useAuth(storageKey);
  return isAuthenticated ? <>{children}</> : <Navigate to={kitRecoveryPath(redirectTo)} replace />;
}
