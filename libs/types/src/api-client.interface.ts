export enum HttpMethod {
  GET = 'GET',
  POST = 'POST',
  PUT = 'PUT',
  PATCH = 'PATCH',
  DELETE = 'DELETE',
}
export enum Environment {
  Development = 'development',
  Staging = 'staging',
  Production = 'production',
}

export interface ApiEndpoint {
  url: string;
  baseURL?: string;
  version?: string;
}

export interface RequestConfig<T = any> {
  method: HttpMethod;
  endpoint: ApiEndpoint | string;
  params?: Record<string, any>;
  data?: T;
  headers?: Record<string, string>;
  requiresAuth?: boolean;
  timeout?: number;
}

export interface ApiResponse<T = any> {
  data: T;
  status: number;
  headers: Record<string, string>;
  statusText: string;
}

export interface ApiError {
  message: string;
  status?: number;
  code?: string;
  data?: any;
}

export type TokenSource = 'localStorage' | 'context' | 'custom';

export interface AuthOptions {
  /**
   * Token sources in order of priority
   */
  sources?: TokenSource[];

  /**
   * Custom function to get auth token (used when 'custom' is in sources)
   */
  getCustomToken?: () => Promise<string | null>;

  /**
   * localStorage key to use when 'localStorage' is in sources
   */
  localStorageKey?: string;

  /**
   * Function to get context API (used when 'context' is in sources)
   */
  getContextToken?: () => Promise<string | null>;

  /**
   * Token type (Bearer by default)
   */
  tokenType?: string;
}

export interface ApiClientConfig {
  baseURL: string;
  timeout?: number;
  defaultHeaders?: Record<string, string>;
  apiVersion?: string;
  requiresAuth?: boolean;
  environment?: Environment;
  onError?: (error: ApiError) => void;
  auth?: AuthOptions;
}
