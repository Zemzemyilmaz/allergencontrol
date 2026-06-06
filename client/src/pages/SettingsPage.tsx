import { useLanguage } from "@/contexts/LanguageContext";
import { useAllergenPreferences } from "@/hooks/useAllergenPreferences";
import { ALLERGENS } from "../../../shared/allergens";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Card } from "@/components/ui/card";
import { AlertCircle, Check } from "lucide-react";
import { useState } from "react";

export default function SettingsPage() {
  const { t, language } = useLanguage();
  const {
    selectedAllergens,
    isLoaded,
    toggleAllergen,
    selectAll,
    deselectAll,
  } = useAllergenPreferences();
  const [saveMessage, setSaveMessage] = useState(false);

  const handleSave = () => {
    setSaveMessage(true);
    setTimeout(() => setSaveMessage(false), 2000);
  };

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-muted-foreground">{t.loading}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-2">
          {language === "tr" ? "Kişisel Alerjenler" : "My Allergens"}
        </h1>
        <p className="text-muted-foreground">
          {language === "tr"
            ? "Sahip olduğunuz alerjenleri seçin. Tarama sonucunda sadece bu alerjenler için uyarı alacaksınız."
            : "Select your allergens. You'll receive alerts only for your selected allergens during scans."}
        </p>
      </div>

      {/* Info banner */}
      <Card className="bg-blue-500/10 border-blue-500/20 p-4 flex gap-3">
        <AlertCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-blue-600 dark:text-blue-400">
          {language === "tr"
            ? "Hiçbir alerjen seçmezseniz, tüm alerjenler için uyarı alacaksınız."
            : "If you select no allergens, you'll receive alerts for all allergens."}
        </div>
      </Card>

      {/* Action buttons */}
      <div className="flex gap-2">
        <Button
          onClick={selectAll}
          variant="outline"
          className="flex-1"
        >
          {language === "tr" ? "Tümünü Seç" : "Select All"}
        </Button>
        <Button
          onClick={deselectAll}
          variant="outline"
          className="flex-1"
        >
          {language === "tr" ? "Tümünü Kaldır" : "Deselect All"}
        </Button>
      </div>

      {/* Allergen grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {ALLERGENS.map((allergen) => {
          const isSelected = selectedAllergens.includes(allergen.key);
          const allergenName =
            language === "tr"
              ? t.allergens14[allergen.key]
              : t.allergens14[allergen.key];

          return (
            <Card
              key={allergen.key}
              className={`p-4 cursor-pointer transition-all duration-200 ${
                isSelected
                  ? "border-primary bg-primary/5 ring-1 ring-primary"
                  : "border-border hover:border-primary/50"
              }`}
              onClick={() => toggleAllergen(allergen.key)}
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Checkbox
                    checked={isSelected}
                    onChange={() => toggleAllergen(allergen.key)}
                    className="w-5 h-5"
                  />
                  {isSelected && (
                    <Check className="w-3 h-3 absolute top-1 left-1 text-primary pointer-events-none" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-2xl">{allergen.icon}</div>
                  <p className="font-medium text-sm text-foreground">
                    {allergenName}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Save confirmation */}
      {saveMessage && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-auto bg-green-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4">
          <Check className="w-4 h-4" />
          <span className="text-sm font-medium">
            {language === "tr" ? "Kaydedildi!" : "Saved!"}
          </span>
        </div>
      )}

      {/* Summary */}
      <Card className="bg-muted/50 p-4">
        <p className="text-sm text-muted-foreground">
          {language === "tr"
            ? `${selectedAllergens.length} alerjen seçildi`
            : `${selectedAllergens.length} allergen selected`}
        </p>
        {selectedAllergens.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {selectedAllergens.map((key) => (
              <span
                key={key}
                className="inline-flex items-center gap-1 bg-primary/20 text-primary text-xs font-medium px-2 py-1 rounded-full"
              >
                {t.allergens14[key]}
              </span>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
