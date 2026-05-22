import { lazy, Suspense, type ReactNode } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { ProtectedRoute } from '@/domains/auth';
import { FullPageLoader } from '@/components/atoms/FullPageLoader';

const LoginPage = lazy(() =>
  import('@/domains/auth/pages/LoginPage/LoginPage').then((m) => ({ default: m.LoginPage })),
);
const DashboardPage = lazy(() =>
  import('@/pages/DashboardPage').then((m) => ({ default: m.DashboardPage })),
);
const BrandKitPage = lazy(() =>
  import('@/pages/BrandKitPage').then((m) => ({ default: m.BrandKitPage })),
);
const LibraryPage = lazy(() =>
  import('@/domains/criativos').then((m) => ({ default: m.LibraryPage })),
);
const EditorPage = lazy(() =>
  import('@/domains/criativos').then((m) => ({ default: m.EditorPage })),
);
const MyCreativesPage = lazy(() =>
  import('@/domains/criativos').then((m) => ({ default: m.MyCreativesPage })),
);
// domain exemplo — remover junto com `frontend/src/domains/healthcheck/` quando 1º domain real existir
const HealthcheckListPage = lazy(() =>
  import('@/domains/healthcheck').then((m) => ({ default: m.HealthcheckListPage })),
);

const withSuspense = (node: ReactNode) => (
  <Suspense fallback={<FullPageLoader />}>{node}</Suspense>
);

export const router = createBrowserRouter([
  {
    path: '/login',
    element: withSuspense(<LoginPage />),
  },
  {
    path: '/',
    element: <ProtectedRoute />,
    children: [
      {
        index: true,
        element: withSuspense(<DashboardPage />),
      },
      {
        path: 'criativos',
        children: [
          {
            index: true,
            element: withSuspense(<MyCreativesPage />),
          },
          {
            path: 'biblioteca',
            element: withSuspense(<LibraryPage />),
          },
          {
            path: 'editor/:templateId',
            element: withSuspense(<EditorPage />),
          },
        ],
      },
      {
        path: 'brand-kit',
        element: withSuspense(<BrandKitPage />),
      },
      {
        path: 'healthcheck',
        element: withSuspense(<HealthcheckListPage />),
      },
      {
        path: '*',
        element: <Navigate to="/" replace />,
      },
    ],
  },
]);
