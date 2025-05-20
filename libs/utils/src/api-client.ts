import axios, { AxiosError, AxiosInstance, AxiosRequestConfig } from 'axios';

import {
  ApiClientConfig,
  ApiEndpoint,
  ApiError,
  ApiResponse,
  AuthOptions,
  Environment,
  HttpMethod,
  RequestConfig,
} from '@/types';

import { getFirebaseClientAuth } from './firebase/client';

export class ApiClient {
  private axiosInstance: AxiosInstance;
  private config: ApiClientConfig;

  constructor(config: ApiClientConfig) {
    // Set default auth configuration
    const defaultAuth: AuthOptions = {
      sources: ['localStorage'],
      localStorageKey: 'auth_token',
      tokenType: 'Bearer',
    };

    this.config = {
      timeout: 30000, // Default timeout of 30 seconds
      apiVersion: 'v1',
      environment: Environment.Production,
      requiresAuth: true,
      ...config,
      // Merge provided auth with defaults
      auth: {
        ...defaultAuth,
        ...config.auth,
      },
    };

    this.axiosInstance = axios.create({
      baseURL: `${this.config.baseURL}/${this.config.apiVersion}`,
      timeout: this.config.timeout,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...this.config.defaultHeaders,
      },
      // Allow cookies to be sent and received
      withCredentials: true,
    });

    // Add request interceptor for auth token
    this.axiosInstance.interceptors.request.use(
      async (config) => {
        // Add auth token if needed and available
        if (this.config.requiresAuth) {
          const token = await this.getAuthToken();
          if (token) {
            const tokenType = this.config.auth?.tokenType || 'Bearer';
            config.headers.Authorization = `${tokenType} ${token}`;
          }
        }

        return config;
      },
      (error) => Promise.reject(error)
    );

    // Add response interceptor for error handling
    this.axiosInstance.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => this.handleApiError(error)
    );
  }

  /**
   * Make an API request
   */
  public async request<RequestData = any, ResponseData = any>(
    config: RequestConfig<RequestData>
  ): Promise<ApiResponse<ResponseData>> {
    try {
      const axiosConfig: AxiosRequestConfig = this.buildRequestConfig(config);
      const response = await this.axiosInstance.request<ResponseData>(
        axiosConfig
      );

      return {
        data: response.data,
        status: response.status,
        headers: response.headers as Record<string, string>,
        statusText: response.statusText,
      };
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return Promise.reject(this.normalizeError(error));
      }
      return Promise.reject(error);
      //  return Promise.reject({
      //    message:
      //      error instanceof Error ? error.message : 'Unknown error occurred',
      //  });
    }
  }

  /**
   * Convenience methods for different HTTP methods
   */
  public async get<T = any>(
    endpoint: ApiEndpoint | string,
    params?: Record<string, any>,
    config?: Omit<RequestConfig, 'method' | 'endpoint' | 'params'>
  ): Promise<ApiResponse<T>> {
    return this.request<any, T>({
      method: HttpMethod.GET,
      endpoint,
      params,
      ...config,
    });
  }

  public async post<RequestData = any, ResponseData = any>(
    endpoint: ApiEndpoint | string,
    data?: RequestData,
    config?: Omit<RequestConfig, 'method' | 'endpoint' | 'data'>
  ): Promise<ApiResponse<ResponseData>> {
    return this.request<RequestData, ResponseData>({
      method: HttpMethod.POST,
      endpoint,
      data,
      ...config,
    });
  }

  public async put<RequestData = any, ResponseData = any>(
    endpoint: ApiEndpoint | string,
    data?: RequestData,
    config?: Omit<RequestConfig, 'method' | 'endpoint' | 'data'>
  ): Promise<ApiResponse<ResponseData>> {
    return this.request<RequestData, ResponseData>({
      method: HttpMethod.PUT,
      endpoint,
      data,
      ...config,
    });
  }

  public async patch<RequestData = any, ResponseData = any>(
    endpoint: ApiEndpoint | string,
    data?: RequestData,
    config?: Omit<RequestConfig, 'method' | 'endpoint' | 'data'>
  ): Promise<ApiResponse<ResponseData>> {
    return this.request<RequestData, ResponseData>({
      method: HttpMethod.PATCH,
      endpoint,
      data,
      ...config,
    });
  }

  public async delete<T = any>(
    endpoint: ApiEndpoint | string,
    params?: Record<string, any>,
    config?: Omit<RequestConfig, 'method' | 'endpoint' | 'params'>
  ): Promise<ApiResponse<T>> {
    return this.request<any, T>({
      method: HttpMethod.DELETE,
      endpoint,
      params,
      ...config,
    });
  }

  /**
   * Build request configuration for axios
   */
  private buildRequestConfig(config: RequestConfig): AxiosRequestConfig {
    const {
      method,
      endpoint,
      params,
      data,
      headers = {},
      requiresAuth = false,
    } = config;

    // Handle both string endpoints and endpoint objects
    let url: string;
    let baseURL:
      | string
      | undefined = `${this.config.baseURL}/${this.config.apiVersion}`;

    if (typeof endpoint === 'string') {
      url = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    } else {
      url = endpoint.url.startsWith('/') ? endpoint.url : `/${endpoint.url}`;
      if (endpoint.baseURL) {
        baseURL = `${endpoint.baseURL}/${endpoint.version}`;
      }

      // Add version to headers if provided in endpoint or use default
      if (endpoint.version && !headers['x-api-version']) {
        headers['x-version'] = endpoint.version;
      }
    }

    // Add default API version if not overridden
    if (!headers['x-version'] && this.config.apiVersion) {
      headers['x-version'] = this.config.apiVersion;
    }

    return {
      method,
      url,
      baseURL,
      params,
      data,
      headers: {
        ...headers,
        requiresAuth, // This will be processed & removed by the interceptor
      },
    };
  }

  /**
   * Handle API errors consistently
   */
  private handleApiError(error: AxiosError): never {
    const normalizedError = this.normalizeError(error);

    // Call global error handler if provided
    if (this.config.onError) {
      this.config.onError(normalizedError);
    }

    throw normalizedError;
  }

  /**
   * Normalize various error types into a consistent format
   */
  private normalizeError(error: AxiosError): ApiError {
    const response = error.response;

    // Server responded with an error
    if (response) {
      return {
        message: this.getErrorMessage(response.data) || error.message,
        status: response.status,
        code: this.getErrorCode(response.data),
        data: response.data,
      };
    }

    // Request was made but no response received
    if (error.request) {
      return {
        message: 'No response received from server',
        code: 'NETWORK_ERROR',
      };
    }

    // Error setting up the request
    return {
      message: error.message || 'Unknown error occurred',
      code: 'REQUEST_SETUP_ERROR',
    };
  }

  /**
   * Extract error message from response data
   */
  private getErrorMessage(data: any): string | undefined {
    if (!data) return undefined;

    // Handle common error response formats
    if (typeof data === 'string') return data;
    if (data.message) return data.message;
    if (data.error?.message) return data.error.message;
    if (data.error && typeof data.error === 'string') return data.error;

    return undefined;
  }

  /**
   * Extract error code from response data
   */
  private getErrorCode(data: any): string | undefined {
    if (!data) return undefined;

    if (data.code) return data.code;
    if (data.error?.code) return data.error.code;

    return undefined;
  }

  /**
   * Get authentication token from configured sources
   * @returns Promise resolving to the token or null
   */
  private async getAuthToken(): Promise<string | null> {
    const { auth } = this.config;
    if (!auth) return null;

    const sources = auth.sources || ['localStorage'];

    // Try each source in priority order
    for (const source of sources) {
      try {
        switch (source) {
          case 'localStorage':
            if (typeof window !== 'undefined') {
              const key = auth.localStorageKey || 'auth_token';
              const token = localStorage.getItem(key);
              if (token) return token;
            }
            break;

          case 'custom':
            if (auth.getCustomToken) {
              const token = await auth.getCustomToken();
              if (token) return token;
            }
            break;
        }
      } catch (error) {
        console.error(`Error retrieving token from ${source}:`, error);
        // Continue to next source
      }
    }

    return null;
  }
}

// Create and export API client factory
export const createApiClient = (config: ApiClientConfig): ApiClient => {
  return new ApiClient(config);
};

// Auth configuration with multiple sources
const getAuthConfig = (): AuthOptions => {
  return {
    // Priority order: First try context, then cookies, then localStorage
    sources: ['custom'],

    // LocalStorage key (fallback)
    localStorageKey: 'auth_token',

    // Get token from React context (useful for server components or testing)
    // getContextToken: async () => {
    //   return null;
    // },

    // Custom function for any other token source
    getCustomToken: async (): Promise<string | null> => {
      // Example: Get token from secure storage or external service
      // or implement refresh token logic here
      if (typeof window === 'undefined') return null;
      try {
        // Maybe call a refresh token endpoint if needed
        // const refreshResponse = await fetch('/api/auth/refresh', ...);
        // return refreshResponse.json().then(data => data.token);
        return (
          (await getFirebaseClientAuth().currentUser?.getIdToken()) || null
        );
      } catch (error) {
        console.error('Failed to refresh token:', error);
        return null;
      }
    },

    // Token type (default is Bearer)
    tokenType: 'Bearer',
  };
};

// Handle different environments
const getApiConfig = (
  env: Environment = Environment.Production
): ApiClientConfig => {
  const BASE_URLS = {
    development: 'http://localhost:3333/api',
    staging: `${process.env['NEXT_PUBLIC_API_BASE_URL']}/api`,
    production: `${process.env['NEXT_PUBLIC_API_BASE_URL']}/api`,
  };

  return {
    baseURL: BASE_URLS[env],
    apiVersion: 'v1',
    environment: env,
    timeout: 30000,
    requiresAuth: true,
    defaultHeaders: {
      'x-client-version': process.env['NEXT_PUBLIC_APP_VERSION'] || '1.0.0',
    },
    // Global error handler (optional)
    onError: (error) => {
      // Log errors globally
      console.error('API Error:', error);

      // You could integrate with error tracking service here
      // reportToErrorService(error);
    },
    // Enhanced auth configuration
    auth: getAuthConfig(),
  };
};

// Create API clients for different backends
export const apiClient = createApiClient(
  getApiConfig(process.env['NODE_ENV'] as Environment)
);
