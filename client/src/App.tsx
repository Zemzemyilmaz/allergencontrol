import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider, useLanguage } from "./contexts/LanguageContext";
import ErrorBoundary from "./components/ErrorBoundary";
import LegalModal from "./components/LegalModal";
import ScannerPage from "./pages/ScannerPage";
import HistoryPage from "./pages/HistoryPage";
import AllergensPage from "./pages/AllergensPage";
import SettingsPage from "./pages/SettingsPage";
import { useScanHistory } from "./hooks/useScanHistory";
import { useState, useEffect, useCallback } from "react";
import { ScanLine, History, ShieldCheck, Sun, Moon, Globe, ShieldAlert, Settings } from "lucide-react";
import { cn } from "./lib/utils";
import type { ProductResult } from "../../server/routers/product";

type Tab = "scanner" | "history" | "allergens" | "settings";

function AppContent() {
  const { t, language, setLanguage } = useLanguage();
  const [activeTab, setActiveTab] = useState<Tab>("scanner");
  const [legalAccepted, setLegalAccepted] = useState(() => {
    return localStorage.getItem("allergen-legal-accepted") === "true";
  });
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const stored = localStorage.getItem("allergen-theme");
    if (stored === "light" || stored === "dark") return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  const [historyBarcode, setHistoryBarcode] = useState<string | undefined>();

  const { history, addEntry, clearHistory } = useScanHistory();

  // Apply theme class to root
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    localStorage.setItem("allergen-theme", theme);
  }, [theme]);

  // Listen to system preference changes
  useEffect(() => {
    const stored = localStorage.getItem("allergen-theme");
    if (stored) return; // User has explicit preference
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e: MediaQueryListEvent) => {
      setTheme(e.matches ? "dark" : "light");
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const handleLegalAccept = () => {
    localStorage.setItem("allergen-legal-accepted", "true");
    setLegalAccepted(true);
  };

  const handleProductFound = useCallback((product: ProductResult) => {
    addEntry(product);
  }, [addEntry]);

  const handleHistorySelect = (barcode: string) => {
    setHistoryBarcode(barcode);
    setActiveTab("scanner");
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
    localStorage.setItem("allergen-theme", theme === "dark" ? "light" : "dark");
  };

  const toggleLanguage = () => {
    setLanguage(language === "tr" ? "en" : "tr");
  };

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    {
      id: "scanner",
      label: t.scanner,
      icon: <ScanLine className="w-5 h-5" />,
    },
    {
      id: "history",
      label: t.history,
      icon: <History className="w-5 h-5" />,
    },
    {
      id: "allergens",
      label: t.allergens,
      icon: <ShieldCheck className="w-5 h-5" />,
    },
    {
      id: "settings",
      label: language === "tr" ? "Alerjenlerim" : "My Allergens",
      icon: <Settings className="w-5 h-5" />,
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Legal modal */}
      <LegalModal open={!legalAccepted} onAccept={handleLegalAccept} />

      {/* Top header */}
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="container">
          <div className="flex items-center justify-between h-14">
            {/* Logo */}
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
                <ScanLine className="w-4 h-4 text-primary-foreground" />
              </div>
              <div className="hidden sm:block">
                <span className="font-bold text-foreground text-sm leading-none block">
                  {t.appTitle}
                </span>
                <span className="text-[10px] text-muted-foreground leading-none">
                  Open Food Facts
                </span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-1">
              {/* Legal disclaimer button */}
              <button
                onClick={() => {
                  setLegalAccepted(false);
                }}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-200"
                title={t.legalTitle}
              >
                <ShieldAlert className="w-4 h-4" />
              </button>

              {/* Language toggle */}
              <button
                onClick={toggleLanguage}
                className="h-9 px-3 rounded-xl flex items-center gap-1.5 text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-200 text-xs font-semibold"
              >
                <Globe className="w-3.5 h-3.5" />
                {language.toUpperCase()}
              </button>

              {/* Theme toggle */}
              <button
                onClick={toggleTheme}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-200"
                title={theme === "dark" ? t.lightMode : t.darkMode}
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 container py-6">
        {activeTab === "scanner" && (
          <ScannerPage
            onProductFound={handleProductFound}
            initialBarcode={historyBarcode}
            onClearInitial={() => setHistoryBarcode(undefined)}
          />
        )}
        {activeTab === "history" && (
          <HistoryPage
            history={history}
            onClear={clearHistory}
            onSelectEntry={handleHistorySelect}
          />
        )}
        {activeTab === "allergens" && <AllergensPage />}
        {activeTab === "settings" && <SettingsPage />}
      </main>

      {/* Bottom navigation */}
      <nav className="sticky bottom-0 z-40 w-full border-t border-border bg-background/90 backdrop-blur-xl">
        <div className="container">
          <div className="flex items-center h-16">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex-1 flex flex-col items-center gap-1 py-2 rounded-xl transition-all duration-200",
                  activeTab === tab.id
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <div
                  className={cn(
                    "transition-all duration-200",
                    activeTab === tab.id ? "scale-110" : "scale-100"
                  )}
                >
                  {tab.icon}
                </div>
                <span className="text-[10px] font-medium leading-none">
                  {tab.label}
                </span>
                {/* Active indicator dot */}
                {activeTab === tab.id && (
                  <div className="w-1 h-1 rounded-full bg-primary" />
                )}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <LanguageProvider>
          <TooltipProvider>
            <Toaster />
            <AppContent />
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
