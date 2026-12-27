
import { useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import {
  Route,
  Switch,
  useLocation,
  Router as WouterRouter,
} from 'wouter';
import {
  ImportReadingsButton,
  type ImportedReadingData,
} from './ImportReadingsButton';

const queryClient = new QueryClient();

function Home() {
  const [data, setData] = useState<ImportedReadingData | null>(null);

  return (
    <div className="min-h-screen w-full bg-slate-950 text-white p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Water Safety Command Center
            </h1>
            <p className="text-sm text-slate-400">
              Import Aqua Spectra JSON readings to inspect water quality status.
            </p>
          </div>
          <ImportReadingsButton
            onImport={(imported) => {
              setData(imported);
            }}
          />
        </header>

        {!data?.sensors?.length ? (
          <div className="rounded-xl border border-dashed border-slate-700 p-10 text-center text-slate-400">
            No readings loaded yet. Click <strong>Import Readings</strong> and
            select your <code>aqua-spectra-readings.json</code> file.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.sensors.map((sensor, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-slate-900 border border-slate-800 p-4 space-y-1"
              >
                <div className="text-xs uppercase tracking-wider text-slate-400">
                  {sensor.parameter || sensor.name || 'Parameter'}
                </div>
                <div className="text-2xl font-semibold">
                  {sensor.value ?? sensor.reading ?? '--'}{' '}
                  <span className="text-sm font-normal text-slate-400">
                    {sensor.unit || ''}
                  </span>
                </div>
                {sensor.status && (
                  <div className="text-xs font-medium text-sky-400">
                    Status: {sensor.status}
                  </div>
                )}
                {sensor.target && (
                  <div className="text-xs text-slate-500">
                    Target: {sensor.target}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Router() {
  return (
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route component={NotFound} />
      </Switch>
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
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
