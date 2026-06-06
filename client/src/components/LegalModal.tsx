import { useLanguage } from "@/contexts/LanguageContext";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ShieldAlert } from "lucide-react";

interface LegalModalProps {
  open: boolean;
  onAccept: () => void;
}

export default function LegalModal({ open, onAccept }: LegalModalProps) {
  const { t } = useLanguage();

  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent
        className="max-w-md rounded-2xl border bg-card text-card-foreground p-0 overflow-hidden"
        showCloseButton={false}
        onInteractOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        {/* Header */}
        <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 border-b border-border p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center flex-shrink-0">
              <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <DialogTitle className="text-base font-bold text-foreground">
                {t.legalTitle}
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground mt-0.5">
                {t.legalDisclaimer}
              </DialogDescription>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
            {t.legalContent}
          </div>

          <Button
            onClick={onAccept}
            className="w-full mt-6 h-11 rounded-xl font-semibold btn-press"
          >
            {t.legalAccept}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
