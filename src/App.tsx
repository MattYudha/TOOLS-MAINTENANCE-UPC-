import { AppProvider } from './context/AppContext';
import { AppShell } from './components/AppShell';
import { MainLayout } from './components/MainLayout';
import { ReportPreview } from './components/ReportPreview';

function AppContent() {
  return (
    <>
      <AppShell>
        <header className="mb-6 md:mb-10 pt-4">
          <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-2 md:mb-3 tracking-tighter shadow-black drop-shadow-sm">
            UPS <span className="text-primary font-normal">ReportGen</span>
          </h1>
          <p className="text-muted-foreground font-serif text-lg max-w-2xl leading-relaxed">
            Industrial-grade facility reporting console.
            <span className="ml-2 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-secondary text-xs font-mono font-bold text-primary border border-primary/20">
              v21.0 AUTO-UNIT
            </span>
          </p>
        </header>

        <MainLayout />
      </AppShell>

      {/* Hidden Print Preview */}
      <ReportPreview />
    </>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
