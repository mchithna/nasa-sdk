/**
 * @fileoverview Core HTTP client wrapper powered by native Node `fetch`.
 * Handles query string assembly, API key authentication, rate limit tracking, and error handling.
 */

import { NasaApiError, NasaRateLimitError } from './errors.js';
import { RateLimitTracker } from './rateLimit.js';
import { buildQueryString, QueryParameters } from '../utils/queryBuilder.js';

/**
 * Options interface for object-based `request` calls.
 */
export interface RequestOptions {
  /**
   * NASA API endpoint path (e.g., `'/planetary/apod'`) or full URL.
   */
  endpoint: string;

  /**
   * Key-value parameters to include in the query string.
   */
  params?: QueryParameters;

  /**
   * The NASA API key for request authentication.
   */
  apiKey: string;

  /**
   * Instance of `RateLimitTracker` to update with HTTP response headers.
   */
  rateLimitTracker: RateLimitTracker;

  /**
   * Base URL for the request. Defaults to `'https://api.nasa.gov'`.
   */
  baseUrl?: string;

  /**
   * Native fetch request options (headers, signals, etc.).
   */
  fetchOptions?: RequestInit;
}

/**
 * Default base URL for official NASA API endpoints.
 */
export const DEFAULT_BASE_URL = 'https://api.nasa.gov';

/**
 * Executes a network request to a NASA API endpoint using native Node `fetch`.
 *
 * Automatically appends the API key and query parameters, records rate limit headers,
 * checks for HTTP 429 (rate limit) and 4xx/5xx errors, and returns the parsed JSON payload.
 *
 * @template T - Expected JSON response payload type.
 * @param endpoint - Endpoint path (e.g. `'/planetary/apod'`) or full URL.
 * @param params - Key-value map of query parameters.
 * @param apiKey - The NASA API key.
 * @param rateLimitTracker - `RateLimitTracker` instance to record rate limit header data.
 * @param baseUrl - Optional base URL. Defaults to `'https://api.nasa.gov'`.
 * @param fetchOptions - Optional native fetch configuration.
 * @returns Promise resolving to the typed JSON response of type `T`.
 * @throws {@link NasaRateLimitError} When HTTP status 429 (Rate Limit Exceeded) is received.
 * @throws {@link NasaApiError} When any non-2xx HTTP status code is returned.
 */
export async function request<T>(
  endpoint: string,
  params: QueryParameters,
  apiKey: string,
  rateLimitTracker: RateLimitTracker,
  baseUrl?: string,
  fetchOptions?: RequestInit
): Promise<T>;

/**
 * Executes a network request to a NASA API endpoint using an options configuration object.
 *
 * @template T - Expected JSON response payload type.
 * @param options - Request options object.
 * @returns Promise resolving to the typed JSON response of type `T`.
 * @throws {@link NasaRateLimitError} When HTTP status 429 (Rate Limit Exceeded) is received.
 * @throws {@link NasaApiError} When any non-2xx HTTP status code is returned.
 */
export async function request<T>(options: RequestOptions): Promise<T>;

export async function request<T>(
  endpointOrOptions: string | RequestOptions,
  paramsArg?: QueryParameters,
  apiKeyArg?: string,
  rateLimitTrackerArg?: RateLimitTracker,
  baseUrlArg?: string,
  fetchOptionsArg?: RequestInit
): Promise<T> {
  let endpoint: string;
  let params: QueryParameters;
  let apiKey: string;
  let rateLimitTracker: RateLimitTracker;
  let baseUrl: string;
  let fetchOptions: RequestInit | undefined;

  if (typeof endpointOrOptions === 'string') {
    endpoint = endpointOrOptions;
    params = paramsArg ?? {};
    apiKey = apiKeyArg ?? '';
    if (!rateLimitTrackerArg) {
      throw new Error('RateLimitTracker instance is required for request()');
    }
    rateLimitTracker = rateLimitTrackerArg;
    baseUrl = baseUrlArg ?? DEFAULT_BASE_URL;
    fetchOptions = fetchOptionsArg;
  } else {
    endpoint = endpointOrOptions.endpoint;
    params = endpointOrOptions.params ?? {};
    apiKey = endpointOrOptions.apiKey;
    rateLimitTracker = endpointOrOptions.rateLimitTracker;
    baseUrl = endpointOrOptions.baseUrl ?? DEFAULT_BASE_URL;
    fetchOptions = endpointOrOptions.fetchOptions;
  }

  // Combine query parameters with API key
  const combinedParams: QueryParameters = {
    ...params,
    api_key: apiKey,
  };

  const queryString = buildQueryString(combinedParams);
  const isFullUrl = endpoint.startsWith('http://') || endpoint.startsWith('https://');
  const targetUrl = isFullUrl ? `${endpoint}${queryString}` : `${baseUrl}${endpoint}${queryString}`;

  const response = await fetch(targetUrl, fetchOptions);

  // Immediately extract and record rate limit headers
  rateLimitTracker.updateFromHeaders(response.headers);

  // Handle Rate Limit Exceeded error (HTTP 429)
  if (response.status === 429) {
    throw new NasaRateLimitError(
      'NASA API rate limit exceeded.',
      rateLimitTracker.remaining
    );
  }

  // Handle general HTTP errors (4xx / 5xx)
  if (!response.ok) {
    let errorBody: unknown;
    try {
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        errorBody = await response.json();
      } else {
        errorBody = await response.text();
      }
    } catch {
      errorBody = null;
    }

    let errorMessage = `NASA API request failed with HTTP status ${response.status} (${response.statusText})`;
    if (typeof errorBody === 'object' && errorBody !== null) {
      if ('error' in errorBody && typeof (errorBody as { error: unknown }).error === 'object') {
        const nestedError = (errorBody as { error: { message?: string } }).error;
        if (nestedError?.message) {
          errorMessage = nestedError.message;
        }
      } else if ('msg' in errorBody && typeof (errorBody as { msg: unknown }).msg === 'string') {
        errorMessage = (errorBody as { msg: string }).msg;
      }
    } else if (typeof errorBody === 'string' && errorBody.trim().length > 0) {
      errorMessage = errorBody;
    }

    throw new NasaApiError(errorMessage, response.status, errorBody);
  }

  // Parse and return typed JSON response
  return (await response.json()) as T;
}
