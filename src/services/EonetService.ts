/**
 * @fileoverview Service wrapper for NASA EONET (Earth Observatory Natural Event Tracker v3) API.
 */

import { NasaValidationError } from '../core/errors.js';
import { QueryParameters } from '../utils/queryBuilder.js';
import { EonetEventsOptions, EonetEventsResponse } from '../types/eonet.types.js';

/**
 * Function type signature for sending requests through the central HTTP client.
 */
export type RequestHandler = <T>(
  endpoint: string,
  params?: QueryParameters,
  fetchOptions?: RequestInit
) => Promise<T>;

/**
 * Direct full URL endpoint for NASA EONET v3 events feed.
 */
const EONET_EVENTS_ENDPOINT = 'https://eonet.gsfc.nasa.gov/api/v3/events';

/**
 * Service for querying NASA Earth Observatory Natural Event Tracker (EONET v3) APIs.
 */
export class EonetService {
  private readonly requestHandler: RequestHandler;

  /**
   * Creates an instance of `EonetService`.
   *
   * @param requestHandler - Function bound to client HTTP request execution logic.
   */
  constructor(requestHandler: RequestHandler) {
    this.requestHandler = requestHandler;
  }

  /**
   * Fetches natural disaster and environmental tracking events (wildfires, severe storms, volcanoes, etc.) from NASA EONET v3.
   *
   * Endpoint: `https://eonet.gsfc.nasa.gov/api/v3/events`
   *
   * @param options - Query parameters including `status` ('open', 'closed', 'all'), `limit`, and `days`.
   * @returns Promise resolving to `EonetEventsResponse`.
   * @throws {@link NasaValidationError} If options (`status`, `limit`, `days`) fail validation checks.
   * @throws {@link NasaApiError} On HTTP request failure.
   * @throws {@link NasaRateLimitError} On rate limit exceeded.
   */
  public async getEvents(options: EonetEventsOptions = {}): Promise<EonetEventsResponse> {
    const params: QueryParameters = {};

    if (options.status !== undefined) {
      const validStatuses = ['open', 'closed', 'all'];
      if (!validStatuses.includes(options.status)) {
        throw new NasaValidationError(
          `Parameter 'status' must be one of: 'open', 'closed', 'all'. Received: ${options.status}`,
          'status',
          options.status
        );
      }
      params.status = options.status;
    }

    if (options.limit !== undefined) {
      if (!Number.isInteger(options.limit) || options.limit <= 0) {
        throw new NasaValidationError(
          `Parameter 'limit' must be a positive integer. Received: ${options.limit}`,
          'limit',
          options.limit
        );
      }
      params.limit = options.limit;
    }

    if (options.days !== undefined) {
      if (!Number.isInteger(options.days) || options.days <= 0) {
        throw new NasaValidationError(
          `Parameter 'days' must be a positive integer. Received: ${options.days}`,
          'days',
          options.days
        );
      }
      params.days = options.days;
    }

    return this.requestHandler<EonetEventsResponse>(EONET_EVENTS_ENDPOINT, params);
  }
}
