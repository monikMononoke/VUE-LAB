import { ref } from "vue";

export const useInlineEdit = (onSave: (newValue: string) => void, originalValue: () => string) => {
  const isEditing = ref(false);

  const handleBlur = (event: Event) => {
    const target = event.target as HTMLElement;
    const newValue = target.textContent?.trim() || "";

    if (newValue && newValue !== originalValue()) {
      onSave(newValue);
    }
    isEditing.value = false;
  };

  const handleKeydown = (event: KeyboardEvent) => {
    if (event.key === "Enter") {
      event.preventDefault();
      (event.target as HTMLElement).blur();
    } else if (event.key === "Escape") {
      event.preventDefault();
      // Restore original text
      (event.target as HTMLElement).textContent = originalValue();
      (event.target as HTMLElement).blur();
    }
  };

  const handleFocus = () => {
    isEditing.value = true;
  };

  return {
    isEditing,
    handleBlur,
    handleKeydown,
    handleFocus,
  };
};
