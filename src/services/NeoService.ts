/**
 * @fileoverview Service wrapper for NASA NeoWs (Near Earth Object Web Service) API.
 */

import { NasaValidationError } from '../core/errors.js';
import { QueryParameters } from '../utils/queryBuilder.js';
import { validateNasaDate } from '../utils/validators.js';
import { NearEarthObject, NeoFeedResponse } from '../types/neo.types.js';

/**
 * Function type signature for executing requests through the central HTTP client.
 */
export type RequestHandler = <T>(
  endpoint: string,
  params?: QueryParameters,
  fetchOptions?: RequestInit
) => Promise<T>;

/**
 * API endpoints for NASA NeoWs service.
 */
const NEO_ENDPOINTS = {
  FEED: '/neo/rest/v1/feed',
  LOOKUP: (id: string) => `/neo/rest/v1/neo/${encodeURIComponent(id)}`,
} as const;

/**
 * Service class for querying NASA Near Earth Object (NeoWs) asteroid feed and lookup APIs.
 */
export class NeoService {
  private readonly requestHandler: RequestHandler;

  /**
   * Creates an instance of `NeoService`.
   *
   * @param requestHandler - Function bound to client HTTP request execution logic.
   */
  constructor(requestHandler: RequestHandler) {
    this.requestHandler = requestHandler;
  }

  /**
   * Fetches the Near Earth Object (NEO) feed for a specified date range.
   *
   * Endpoint: `/neo/rest/v1/feed`
   *
   * @param startDate - Start date formatted as `YYYY-MM-DD` or a JavaScript `Date` instance.
   * @param endDate - Optional end date formatted as `YYYY-MM-DD` or a JavaScript `Date` instance.
   * @returns Promise resolving to `NeoFeedResponse`.
   * @throws {@link NasaValidationError} If date validation fails.
   * @throws {@link NasaApiError} On HTTP request failure.
   * @throws {@link NasaRateLimitError} On rate limit exceeded.
   */
  public async getFeed(
    startDate: string | Date,
    endDate?: string | Date
  ): Promise<NeoFeedResponse> {
    const validStartDate = validateNasaDate(startDate, 'startDate');
    const params: QueryParameters = { start_date: validStartDate };

    if (endDate !== undefined) {
      params.end_date = validateNasaDate(endDate, 'endDate');
    }

    return this.requestHandler<NeoFeedResponse>(NEO_ENDPOINTS.FEED, params);
  }

  /**
   * Fetches detailed information for a single asteroid by its NASA JPL ID.
   *
   * Endpoint: `/neo/rest/v1/neo/{id}`
   *
   * @param id - Asteroid ID (e.g. `'3542519'` or `'2000433'`).
   * @returns Promise resolving to `NearEarthObject`.
   * @throws {@link NasaValidationError} If the asteroid ID is empty or invalid.
   * @throws {@link NasaApiError} On HTTP request failure.
   * @throws {@link NasaRateLimitError} On rate limit exceeded.
   */
  public async getAsteroid(id: string): Promise<NearEarthObject> {
    if (typeof id !== 'string' || id.trim().length === 0) {
      throw new NasaValidationError(
        `Parameter 'id' must be a non-empty string. Received: ${id}`,
        'id',
        id
      );
    }

    const cleanId = id.trim();
    const endpoint = NEO_ENDPOINTS.LOOKUP(cleanId);

    return this.requestHandler<NearEarthObject>(endpoint);
  }
}
