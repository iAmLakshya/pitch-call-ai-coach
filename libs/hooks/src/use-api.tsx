import { ApiError, ApiResponse, HttpMethod } from '@/types';
import { apiClient } from '@/utils/api-client';
import { useEffect, useState } from 'react';

interface UseApiOptions<T> {
  onSuccess?: (data: T) => void;
  onError?: (error: ApiError) => void;
  initialData?: T;
  autoFetch?: boolean;
}

interface UseApiState<T> {
  data: T | null;
  error: ApiError | null;
  loading: boolean;
}

export function useApi<RequestData = any, ResponseData = any>(
  endpoint: string,
  method: HttpMethod = HttpMethod.GET,
  options: UseApiOptions<ResponseData> = {}
) {
  const { onSuccess, onError, initialData = null, autoFetch = true } = options;
  const [state, setState] = useState<UseApiState<ResponseData>>({
    data: initialData,
    error: null,
    loading: autoFetch,
  });

  const executeRequest = async (
    requestData?: RequestData,
    params?: Record<string, any>
  ) => {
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
      onSuccess?.(response.data);
      return response.data;
    } catch (error) {
      const apiError = error as ApiError;
      setState({ data: null, error: apiError, loading: false });
      onError?.(apiError);
      throw apiError;
    }
  };

  useEffect(() => {
    let isMounted = true;

    if (autoFetch && method === 'GET') {
      (async () => {
        try {
          const data = await executeRequest();
          if (isMounted) {
            setState({ data, error: null, loading: false });
          }
        } catch (error) {
          // Error already handled in executeRequest
        }
      })();
    } else if (!autoFetch) {
      setState((prev) => ({ ...prev, loading: false }));
    }

    return () => {
      isMounted = false;
    };
  }, [endpoint, method, autoFetch]);

  return {
    ...state,
    execute: executeRequest,
    reload: () => executeRequest(),
  };
}
