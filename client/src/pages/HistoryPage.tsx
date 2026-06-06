import { useLanguage } from "@/contexts/LanguageContext";
import type { HistoryEntry } from "@/hooks/useScanHistory";
import { Clock, Package, Trash2, ChevronRight, History } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HistoryPageProps {
  history: HistoryEntry[];
  onClear: () => void;
  onSelectEntry: (barcode: string) => void;
}

function formatRelativeTime(timestamp: number, language: string): string {
  const now = Date.now();
  const diff = now - timestamp;
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (language === "tr") {
    if (seconds < 60) return "Az önce";
    if (minutes < 60) return `${minutes} dakika önce`;
    if (hours < 24) return `${hours} saat önce`;
    if (days === 1) return "Dün";
    if (days < 7) return `${days} gün önce`;
    return new Date(timestamp).toLocaleDateString("tr-TR");
  } else {
    if (seconds < 60) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days}d ago`;
    return new Date(timestamp).toLocaleDateString("en-US");
  }
}

export default function HistoryPage({
  history,
  onClear,
  onSelectEntry,
}: HistoryPageProps) {
  const { t, language } = useLanguage();

  const handleClear = () => {
    if (window.confirm(t.clearHistoryConfirm)) {
      onClear();
    }
  };

  return (
    <div className="pb-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">
            {t.historyTitle}
          </h1>
          {history.length > 0 && (
            <p className="text-sm text-muted-foreground mt-0.5">
              {history.length} {language === "tr" ? "ürün" : "products"}
            </p>
          )}
        </div>
        {history.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClear}
            className="text-destructive hover:text-destructive hover:bg-destructive/10 gap-1.5 rounded-xl"
          >
            <Trash2 className="w-3.5 h-3.5" />
            {t.clearHistory}
          </Button>
        )}
      </div>

      {/* Empty state */}
      {history.length === 0 && (
        <div className="flex flex-col items-center gap-4 py-16 text-center">
          <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center">
            <History className="w-8 h-8 text-muted-foreground" />
          </div>
          <div>
            <p className="font-semibold text-foreground">{t.historyEmpty}</p>
            <p className="text-sm text-muted-foreground mt-1 max-w-xs">
              {t.historyEmptyDesc}
            </p>
          </div>
        </div>
      )}

      {/* History list */}
      {history.length > 0 && (
        <div className="flex flex-col gap-2 stagger-children">
          {history.map((entry) => (
            <button
              key={entry.id}
              onClick={() => onSelectEntry(entry.barcode)}
              className={cn(
                "w-full flex items-center gap-3 p-4 rounded-2xl border bg-card text-card-foreground text-left",
                "hover:border-primary/30 hover:bg-accent/20 transition-all duration-200 btn-press",
                "group"
              )}
            >
              {/* Product image or placeholder */}
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-muted overflow-hidden">
                {entry.imageUrl ? (
                  <img
                    src={entry.imageUrl}
                    alt={entry.name || entry.barcode}
                    className="w-full h-full object-contain p-1"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Package className="w-5 h-5 text-muted-foreground" />
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-foreground text-sm truncate">
                  {entry.name || entry.barcode}
                </p>
                {entry.brands && (
                  <p className="text-xs text-muted-foreground truncate mt-0.5">
                    {entry.brands}
                  </p>
                )}
                <div className="flex items-center gap-1 mt-1">
                  <Clock className="w-3 h-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">
                    {formatRelativeTime(entry.scannedAt, language)}
                  </span>
                  {!entry.found && (
                    <span className="text-xs text-muted-foreground ml-1 opacity-60">
                      · {language === "tr" ? "Bulunamadı" : "Not found"}
                    </span>
                  )}
                </div>
              </div>

              {/* Arrow */}
              <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0 group-hover:text-primary transition-colors" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
