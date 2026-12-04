import { useState, useEffect, useCallback } from "react";

// Fetches JSON from `url` and returns { data, loading, error }.
export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(
    async (signal) => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(url, { signal });
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        setData(await response.json());
      } catch (err) {
        // Ignore aborts caused by unmount or a URL change.
        if (err.name !== "AbortError") setError(err);
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    },
    [url]
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchData(controller.signal);
    return () => controller.abort();
  }, [fetchData]);

  return { data, loading, error };
}
