import { ApiError, ApiResponse, HttpMethod } from '@/types';
import { apiClient } from '@/utils/api-client';
import { useCallback, useEffect, useMemo, useState } from 'react';

interface UseApiOptions<X, T> {
  onSuccess?: (data: T) => void;
  onError?: (error: ApiError) => void;
  initialData?: T;
  autoFetch?: boolean;
  requestData?: X;
  params?: Record<string, any>;
}

interface UseApiState<T> {
  data: T | null;
  error: ApiError | null;
  loading: boolean;
}

export function useApi<RequestData = any, ResponseData = any>(
  endpoint: string,
  method: HttpMethod = HttpMethod.GET,
  options: UseApiOptions<RequestData, ResponseData> = {}
) {
  const { onSuccess, onError, initialData = null, autoFetch = false } = options;

  // Memoize options to prevent unnecessary re-renders
  const memoizedOptions = useMemo(
    () => ({
      onSuccess,
      onError,
      initialData,
      autoFetch,
    }),
    [onSuccess, onError, initialData, autoFetch]
  );

  const [state, setState] = useState<UseApiState<ResponseData>>({
    data: memoizedOptions.initialData,
    error: null,
    loading: memoizedOptions.autoFetch,
  });

  // Memoize the executeRequest function to prevent unnecessary recreations
  const executeRequest = useCallback(
    async (requestData?: RequestData, params?: Record<string, any>) => {
      setState((prev) => ({ ...prev, loading: true, error: null }));

      try {
        let response: ApiResponse<ResponseData>;

        switch (method) {
          case 'GET':
            response = await apiClient.get<ResponseData>(endpoint, params);
            break;
          case 'POST':
            response = await apiClient.post<RequestData, ResponseData>(
              endpoint,
              requestData
            );
            break;
          case 'PUT':
            response = await apiClient.put<RequestData, ResponseData>(
              endpoint,
              requestData
            );
            break;
          case 'PATCH':
            response = await apiClient.patch<RequestData, ResponseData>(
              endpoint,
              requestData
            );
            break;
          case 'DELETE':
            response = await apiClient.delete<ResponseData>(endpoint, params);
            break;
          default:
            throw new Error(`Unsupported method: ${method}`);
        }

        setState({ data: response.data, error: null, loading: false });
        memoizedOptions.onSuccess?.(response.data);
        return response.data;
      } catch (error) {
        const apiError = error as ApiError;
        setState({ data: null, error: apiError, loading: false });
        memoizedOptions.onError?.(apiError);
        throw apiError;
      }
    },
    [endpoint, method, memoizedOptions]
  );

  // Memoized reload function
  const reload = useCallback(
    (r?: RequestData, p?: Record<string, any>) => executeRequest(r, p),
    [executeRequest]
  );

  // Effect for auto-fetching, with memoized dependencies
  useEffect(() => {
    let isMounted = true;

    if (memoizedOptions.autoFetch && method === 'GET') {
      (async () => {
        try {
          const data = await executeRequest(
            options.requestData,
            options.params
          );
          if (isMounted) {
            setState({ data, error: null, loading: false });
          }
        } catch (error) {
          // Error already handled in executeRequest
        }
      })();
    } else if (!memoizedOptions.autoFetch) {
      setState((prev) => ({ ...prev, loading: false }));
    }

    return () => {
      isMounted = false;
    };
  }, [executeRequest, method, memoizedOptions.autoFetch]);

  // Memoize the return object to ensure stable references
  return useMemo(
    () => ({
      ...state,
      execute: executeRequest,
      reload,
    }),
    [state, executeRequest, reload]
  );
}
