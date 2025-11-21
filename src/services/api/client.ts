/**
 * API Client Configuration
 * Centralized HTTP client for all API calls
 * 
 * Usage:
 * import { apiClient } from '@/services/api/client';
 * const data = await apiClient.get<User>('/users/123');
 */

import { API_CONFIG } from '../../constants/config';

export interface ApiResponse<T> {
  data: T;
  message?: string;
  status: number;
}

export interface ApiError {
  message: string;
  status: number;
  errors?: Record<string, string[]>;
}

class ApiClient {
  private baseURL: string;
  private timeout: number;

  constructor(baseURL: string, timeout: number) {
    this.baseURL = baseURL;
    this.timeout = timeout;
  }

  /**
   * Get authentication token from localStorage
   */
  private getAuthToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('auth-token');
  }

  /**
   * Build request headers
   */
  private buildHeaders(customHeaders?: HeadersInit): HeadersInit {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(customHeaders as Record<string, string>),
    };

    const token = this.getAuthToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    return headers;
  }

  /**
   * Handle API response
   */
  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const error: ApiError = {
        message: response.statusText,
        status: response.status,
      };

      try {
        const errorData = await response.json();
        error.message = errorData.message || error.message;
        error.errors = errorData.errors;
      } catch {
        // Response body is not JSON
      }

      if (response.status === 401) {
        // Unauthorized - redirect to login
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
      }

      throw error;
    }

    // Handle 204 No Content
    if (response.status === 204) {
      return null as T;
    }

    return response.json();
  }

  /**
   * Build full URL with query parameters
   */
  private buildURL(endpoint: string, params?: Record<string, any>): string {
    const url = new URL(endpoint, this.baseURL);

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value));
        }
      });
    }

    return url.toString();
  }

  /**
   * Generic request method
   */
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(this.buildURL(endpoint), {
        ...options,
        headers: this.buildHeaders(options.headers),
        signal: controller.signal,
      });

      return await this.handleResponse<T>(response);
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        throw new Error('Request timeout');
      }
      throw error;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  /**
   * GET request
   */
  async get<T>(
    endpoint: string,
    params?: Record<string, any>,
    options?: RequestInit
  ): Promise<T> {
    const url = params ? this.buildURL(endpoint, params) : endpoint;
    return this.request<T>(url, {
      ...options,
      method: 'GET',
    });
  }

  /**
   * POST request
   */
  async post<TResponse, TBody = unknown>(
    endpoint: string,
    data?: TBody,
    options?: RequestInit
  ): Promise<TResponse> {
    if (data instanceof FormData) {
      const headers = this.buildHeaders(options?.headers);
      delete (headers as any)['Content-Type'];
      return this.request<TResponse>(endpoint, {
        ...options,
        method: 'POST',
        headers,
        body: data,
      });
    }
    return this.request<TResponse>(endpoint, {
      ...options,
      method: 'POST',
      body: data === undefined ? undefined : JSON.stringify(data as any),
    });
  }

  /**
   * PUT request
   */
  async put<TResponse, TBody = unknown>(
    endpoint: string,
    data?: TBody,
    options?: RequestInit
  ): Promise<TResponse> {
    if (data instanceof FormData) {
      const headers = this.buildHeaders(options?.headers);
      delete (headers as any)['Content-Type'];
      return this.request<TResponse>(endpoint, {
        ...options,
        method: 'PUT',
        headers,
        body: data,
      });
    }
    return this.request<TResponse>(endpoint, {
      ...options,
      method: 'PUT',
      body: data === undefined ? undefined : JSON.stringify(data as any),
    });
  }

  /**
   * PATCH request
   */
  async patch<TResponse, TBody = unknown>(
    endpoint: string,
    data?: TBody,
    options?: RequestInit
  ): Promise<TResponse> {
    if (data instanceof FormData) {
      const headers = this.buildHeaders(options?.headers);
      delete (headers as any)['Content-Type'];
      return this.request<TResponse>(endpoint, {
        ...options,
        method: 'PATCH',
        headers,
        body: data,
      });
    }
    return this.request<TResponse>(endpoint, {
      ...options,
      method: 'PATCH',
      body: data === undefined ? undefined : JSON.stringify(data as any),
    });
  }

  /**
   * DELETE request
   */
  async delete<T>(endpoint: string, options?: RequestInit): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'DELETE',
    });
  }

  /**
   * Upload file(s)
   */
  async upload<T>(
    endpoint: string,
    formData: FormData,
    options?: RequestInit
  ): Promise<T> {
    // Don't set Content-Type for FormData - browser will set it with boundary
    const headers = this.buildHeaders(options?.headers) as Record<string, string>;
    delete headers['Content-Type'];

    return this.request<T>(endpoint, {
      ...options,
      method: 'POST',
      headers,
      body: formData,
    });
  }
}

// Export singleton instance
export const apiClient = new ApiClient(API_CONFIG.baseURL, API_CONFIG.timeout);

// Export mock client for development/testing
export class MockApiClient extends ApiClient {
  constructor() {
    super('http://localhost:3000/api', 10000);
  }

  // Override methods to return mock data
  async get<T>(endpoint: string): Promise<T> {
    console.log('[MockApiClient] GET:', endpoint);
    // Return mock data based on endpoint
    return {} as T;
  }

  async post<TResponse, TBody = unknown>(endpoint: string, data?: TBody): Promise<TResponse> {
    console.log('[MockApiClient] POST:', endpoint, data);
    return {} as TResponse;
  }

  // ... other mock implementations
}

// Use mock client in development if no real API
export const client =
  process.env.NODE_ENV === 'development' && !process.env.VITE_API_URL
    ? new MockApiClient()
    : apiClient;
