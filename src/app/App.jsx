import { useLocation } from 'react-router-dom';
import useGetCurrentUser from '../shared/hooks/useGetCurrentUser';
import ScrollToTop from '../shared/layout/ScrollToTop';
import Navigation from '../shared/layout/Navigation';
import AppRoutes from './AppRoutes';
import ErrorBoundary from './ErrorBoundary';
import Notifications from './Notifications';
export default function App() {
  useGetCurrentUser();
  const {
    pathname
  } = useLocation();
  const workspace = /^\/problem\//.test(pathname) || /^\/contest\/[^/]+\/problem\//.test(pathname) || /^\/interview\/.+/.test(pathname);
  return <div className="app-shell min-h-dvh bg-zinc-950 text-zinc-200">
      <a href="#main-content" className="skip-link">Skip to content</a>
      {!workspace && <Navigation />}
      <Notifications />
      <ScrollToTop />
      <main id="main-content" tabIndex={-1} className={workspace ? '' : 'app-content'}>
        <ErrorBoundary key={pathname}><AppRoutes /></ErrorBoundary>
      </main>
    </div>;
}
