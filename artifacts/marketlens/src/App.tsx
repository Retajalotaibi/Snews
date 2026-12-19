import { type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import Overview from '@/pages/overview';
import News from '@/pages/news';
import Comparison from '@/pages/comparison';
import { MarketShell } from '@/components/market-shell';
import { I18nProvider } from '@/lib/i18n';
import {
  Route,
  Switch,
  useLocation,
  Redirect,
  Router as WouterRouter,
} from 'wouter';

// One retry keeps a real outage from showing a loading state for ~7 seconds.
const queryClient = new QueryClient({ defaultOptions: { queries: { retry: 1 } } });

function Router() {
  return (
    // Keep a shared shell (sidebar, navbar) outside the boundary so it
    // survives a page crash.
    <RoutedErrorBoundary>
      <MarketShell>
        <Switch>
          <Route path="/" component={News} />
          <Route path="/overview" component={Overview} />
          {/* The news desk used to live at /news; keep old links working. */}
          <Route path="/news"><Redirect to="/" replace /></Route>
          <Route path="/gold-vs-stocks" component={Comparison} />
          <Route component={NotFound} />
        </Switch>
      </MarketShell>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <I18nProvider>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
      </I18nProvider>
    </QueryClientProvider>
  );
}

export default App;
