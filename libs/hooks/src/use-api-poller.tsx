import { useState, useEffect } from 'react';

interface APIPollerProps<ResponseData> {
  refresh: (() => Promise<ResponseData>) | undefined;
  condition: (data?: ResponseData) => boolean;
  pollingInterval?: number;
  maxAttempts?: number;
}

interface APIPollerResult<ResponseData> {
  data: ResponseData | null;
  loading: boolean;
  error: Error | null;
  attempts: number;
}

export function useApiPoller<ResponseData>({
  refresh,
  condition,
  pollingInterval = 5000,
  maxAttempts = 100,
}: APIPollerProps<ResponseData>): APIPollerResult<ResponseData> {
  const [data, setData] = useState<ResponseData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);
  const [attempts, setAttempts] = useState<number>(0);

  useEffect(() => {
    let timerId: NodeJS.Timeout | null = null;
    let isMounted = true;

    const fetchData = async (): Promise<void> => {
      try {
        // Call the provided function instead of fetching from an endpoint
        const result = await refresh?.();

        if (isMounted) {
          setData(result || null);

          // Check if condition is met
          if (condition(result)) {
            setLoading(false);
            if (timerId) clearTimeout(timerId);
          } else {
            // Increment attempts
            setAttempts((prev) => {
              const newAttempts = prev + 1;
              // Stop if maximum attempts reached
              if (newAttempts >= maxAttempts) {
                setLoading(false);
                if (timerId) clearTimeout(timerId);
                setError(new Error('Maximum polling attempts reached'));
                return newAttempts;
              }

              // Schedule next poll
              timerId = setTimeout(fetchData, pollingInterval);
              return newAttempts;
            });
          }
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err : new Error(String(err)));
          setLoading(false);
        }
      }
    };

    // Start polling
    fetchData();

    // Cleanup function
    return () => {
      isMounted = false;
      if (timerId) {
        clearTimeout(timerId);
      }
    };
  }, [refresh, condition, pollingInterval, maxAttempts]);

  return { data, loading, error, attempts };
}
