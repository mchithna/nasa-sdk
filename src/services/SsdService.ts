/**
 * @fileoverview Service wrapper for NASA JPL Solar System Dynamics (SSD) API (ssd-api.jpl.nasa.gov).
 */

import { NasaValidationError } from '../core/errors.js';
import { QueryParameters } from '../utils/queryBuilder.js';
import { validateNasaDate } from '../utils/validators.js';
import {
  SsdCloseApproachOptions,
  SsdCloseApproachResponse,
  SsdSentryOptions,
  SsdSentryResponse,
} from '../types/ssd.types.js';

/**
 * Function type signature for executing requests through the central HTTP client.
 */
export type RequestHandler = <T>(
  endpoint: string,
  params?: QueryParameters,
  fetchOptions?: RequestInit
) => Promise<T>;

/**
 * Direct full URL endpoints for NASA JPL Solar System Dynamics service.
 */
const SSD_ENDPOINTS = {
  CAD: 'https://ssd-api.jpl.nasa.gov/cad.api',
  SENTRY: 'https://ssd-api.jpl.nasa.gov/sentry.api',
} as const;

/**
 * Service class for querying NASA JPL Solar System Dynamics (SSD) APIs (CAD and Sentry).
 */
export class SsdService {
  private readonly requestHandler: RequestHandler;

  /**
   * Creates an instance of `SsdService`.
   *
   * @param requestHandler - Function bound to client HTTP request execution logic.
   */
  constructor(requestHandler: RequestHandler) {
    this.requestHandler = requestHandler;
  }

  /**
   * Fetches small-body close-approach data (CAD) for Earth or other solar system planetary bodies.
   *
   * Endpoint: `https://ssd-api.jpl.nasa.gov/cad.api`
   *
   * @param options - Query parameters (`dateMin`, `dateMax`, `distMax`, `body`, `fullname`, `limit`).
   * @returns Promise resolving to `SsdCloseApproachResponse`.
   * @throws {@link NasaValidationError} If options fail validation checks.
   * @throws {@link NasaApiError} On HTTP request failure.
   * @throws {@link NasaRateLimitError} On rate limit exceeded.
   */
  public async getCloseApproaches(
    options: SsdCloseApproachOptions = {}
  ): Promise<SsdCloseApproachResponse> {
    const params: QueryParameters = {};

    if (options.dateMin !== undefined) {
      params['date-min'] = validateNasaDate(options.dateMin, 'dateMin');
    }

    if (options.dateMax !== undefined) {
      params['date-max'] = validateNasaDate(options.dateMax, 'dateMax');
    }

    if (options.distMax !== undefined) {
      const distStr = String(options.distMax).trim();
      if (distStr.length === 0) {
        throw new NasaValidationError(
          `Parameter 'distMax' must be a non-empty string or number. Received: ${options.distMax}`,
          'distMax',
          options.distMax
        );
      }
      params['dist-max'] = distStr;
    }

    if (options.body !== undefined && options.body.trim().length > 0) {
      params.body = options.body.trim();
    }

    if (options.fullname !== undefined) {
      params.fullname = options.fullname;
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

    return this.requestHandler<SsdCloseApproachResponse>(SSD_ENDPOINTS.CAD, params);
  }

  /**
   * Fetches Sentry asteroid Earth impact risk monitoring data.
   *
   * Endpoint: `https://ssd-api.jpl.nasa.gov/sentry.api`
   *
   * @param options - Query parameters (`spk`, `des`, `days`, `all`, `removed`).
   * @returns Promise resolving to `SsdSentryResponse`.
   * @throws {@link NasaValidationError} If options fail validation checks.
   * @throws {@link NasaApiError} On HTTP request failure.
   * @throws {@link NasaRateLimitError} On rate limit exceeded.
   */
  public async getSentryImpactRisks(
    options: SsdSentryOptions = {}
  ): Promise<SsdSentryResponse> {
    const params: QueryParameters = {};

    if (options.spk !== undefined) {
      const spkStr = String(options.spk).trim();
      if (spkStr.length === 0) {
        throw new NasaValidationError(
          `Parameter 'spk' must be a non-empty string or number. Received: ${options.spk}`,
          'spk',
          options.spk
        );
      }
      params.spk = spkStr;
    }

    if (options.des !== undefined && options.des.trim().length > 0) {
      params.des = options.des.trim();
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

    if (options.all !== undefined) {
      params.all = options.all;
    }

    if (options.removed !== undefined) {
      params.removed = options.removed;
    }

    return this.requestHandler<SsdSentryResponse>(SSD_ENDPOINTS.SENTRY, params);
  }
}
