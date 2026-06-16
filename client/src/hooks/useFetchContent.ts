import { useState, useEffect } from 'react';

export function useFetchContent<T>(url: string, defaultData: T) {
  const [data, setData] = useState<T>(defaultData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (active) {
          setData(json);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error(`Error loading content from ${url}:`, err);
        if (active) {
          // Keep default fallback data
          setError(err);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [url]);

  return { data, loading, error };
}
