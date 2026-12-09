import { useEffect, useState } from "react";

/**
 * Хранит строковое значение в localStorage.
 * Читает сохранённое значение при монтировании, записывает при изменении
 * и синхронизируется между вкладками через событие storage.
 */
export function usePersistentState<T extends string>(
  key: string,
  initialValue: T,
): [T, (value: T) => void] {
  const [value, setValue] = useState<T>(() => {
    const stored = localStorage.getItem(key);

    return stored === null ? initialValue : (stored as T);
  });

  useEffect(() => {
    localStorage.setItem(key, value);
  }, [key, value]);

  useEffect(() => {
    function handleStorage(event: StorageEvent): void {
      if (event.key !== key) return;

      setValue(event.newValue === null ? initialValue : (event.newValue as T));
    }

    window.addEventListener("storage", handleStorage);

    return () => window.removeEventListener("storage", handleStorage);
  }, [key, initialValue]);

  return [value, setValue];
}
