/**
 * Base API client configuration
 * Uses VITE_API_URL if set, otherwise uses relative paths (works with Vite proxy)
 */
const API_BASE_URL = import.meta.env.VITE_API_URL || '';

/**
 * API Error class for better error handling
 */
export class ApiError extends Error {
  statusCode?: number;
  details?: string;

  constructor(message: string, statusCode?: number, details?: string) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.details = details;
  }
}

/**
 * Base fetch wrapper that handles errors and returns JSON
 * 
 * @param endpoint - API endpoint (e.g., '/api/expenses')
 * @param options - Fetch options (method, body, headers, etc.)
 * @returns Parsed JSON response
 * @throws {ApiError} If the request fails or returns an error status
 */
export async function apiClient<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;

  // Set default headers
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    // Parse response body (even for errors, API returns JSON)
    let data: unknown;
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      data = await response.text();
    }

    // Handle error responses
    if (!response.ok) {
      // Extract error message from API response
      const errorMessage =
        typeof data === 'object' &&
        data !== null &&
        'error' in data &&
        typeof (data as { error: unknown }).error === 'string'
          ? (data as { error: string }).error
          : `Request failed with status ${response.status}`;

      const errorDetails =
        typeof data === 'object' &&
        data !== null &&
        'details' in data &&
        typeof (data as { details: unknown }).details === 'string'
          ? (data as { details: string }).details
          : undefined;

      throw new ApiError(errorMessage, response.status, errorDetails);
    }

    return data as T;
  } catch (error) {
    // Re-throw ApiError as-is
    if (error instanceof ApiError) {
      throw error;
    }

    // Handle network errors or other fetch failures
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new ApiError(
        'Network error: Unable to connect to the server',
        0,
        error.message
      );
    }

    // Re-throw unknown errors
    throw new ApiError(
      error instanceof Error ? error.message : 'Unknown error occurred',
      undefined,
      error instanceof Error ? error.stack : undefined
    );
  }
}

