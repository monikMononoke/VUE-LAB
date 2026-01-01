import { ref } from "vue";
import type { Meal } from "@/types";

interface WeeklyPlanExportOptions {
  getMeals: () => Meal[];
  daysOrder: string[];
  emptyPlaceholder?: string;
}

export function useWeeklyPlanExport(options: WeeklyPlanExportOptions) {
  const isCopying = ref(false);
  const copySuccess = ref(false);
  const copyError = ref<string | null>(null);

  const buildPlanText = () => {
    const meals = options.getMeals() || [];
    const emptyLabel = options.emptyPlaceholder ?? "(sin platos)";

    const lines: string[] = ["PLAN SEMANAL", ""];

    for (const day of options.daysOrder) {
      const dayMeals = meals
        .filter((meal) => meal.day?.toLowerCase() === day.toLowerCase())
        .sort((a, b) => a.id - b.id);

      lines.push(`${day}:`);

      if (dayMeals.length === 0) {
        lines.push(`  - ${emptyLabel}`);
      } else {
        for (const meal of dayMeals) {
          lines.push(`  - ${meal.name}`);
        }
      }
      lines.push("");
    }

    return lines.join("\n");
  };

  const copyToClipboard = async () => {
    isCopying.value = true;
    copySuccess.value = false;
    copyError.value = null;

    try {
      const text = buildPlanText();

      if (!text.trim()) {
        copyError.value = "No hay platos para copiar";
        return;
      }

      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        fallbackCopy(text);
      }

      copySuccess.value = true;
      setTimeout(() => {
        copySuccess.value = false;
      }, 3000);
    } catch (err) {
      copyError.value = err instanceof Error ? err.message : "No se pudo copiar";
    } finally {
      isCopying.value = false;
    }
  };

  const fallbackCopy = (text: string) => {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
  };

  return {
    isCopying,
    copySuccess,
    copyError,
    copyToClipboard,
  };
}
