import { parseISO } from "date-fns";
import { useEffect, useRef, useState } from "react";
import { browser } from "wxt/browser";

function dateReviver(_keyL: string, value: unknown){
    if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}T/.test(value)) {
        return parseISO(value)
    }

    return value

}

export function useLocalStorage<T>(key: string, initialValue: T) {
  const initialValueRef = useRef(initialValue);
  const [storedValue, setStoredValue] = useState(initialValue);
  const [loadedKey, setLoadedKey] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoadedKey(null);

    browser.storage.local
      .get(key)
      .then((result) => {
        if (!active) return;

        const saved = result[key];
        const value =
          saved === undefined
            ? initialValueRef.current
            : (JSON.parse(saved as string, dateReviver) as T);

        setStoredValue(value);
        setLoadedKey(key);
      })
      .catch((error: unknown) => {
        console.error(`Failed to load "${key}" from extension storage`, error);
      });

    return () => {
      active = false;
    };
  }, [key]);

  useEffect(() => {
    if (loadedKey !== key) return;

    try {
      const serialized = JSON.stringify(storedValue);
      if (serialized === undefined) {
        throw new Error(`Could not serialize "${key}"`);
      }

      void browser.storage.local
        .set({ [key]: serialized })
        .catch((error: unknown) => {
          console.error(`Failed to save "${key}" to extension storage`, error);
        });
    } catch (error) {
      console.error(`Failed to serialize "${key}"`, error);
    }
  }, [key, loadedKey, storedValue]);

  return [storedValue, setStoredValue] as const;
}

