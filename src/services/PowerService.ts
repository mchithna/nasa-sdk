/**
 * @fileoverview Service wrapper for NASA POWER (Prediction Of Worldwide Energy Resources) API.
 */

import { NasaValidationError } from '../core/errors.js';
import { QueryParameters } from '../utils/queryBuilder.js';
import {
  PowerDailyPointOptions,
  PowerDailyPointResponse,
} from '../types/power.types.js';

/**
 * Function type signature for sending requests through the central HTTP client.
 */
export type RequestHandler = <T>(
  endpoint: string,
  params?: QueryParameters,
  fetchOptions?: RequestInit
) => Promise<T>;

/**
 * Direct full URL endpoint for NASA POWER daily point climate data.
 */
const POWER_DAILY_POINT_ENDPOINT = 'https://power.larc.nasa.gov/api/temporal/daily/point';

/**
 * Formats date inputs (Date instance, YYYYMMDD string, or number) into standard YYYYMMDD format.
 *
 * @param value - Raw date input value.
 * @param paramName - Parameter name for error reporting.
 * @returns Formatted 8-digit YYYYMMDD string.
 * @throws {@link NasaValidationError} If the date format is invalid.
 */
function formatPowerDate(value: string | Date | number, paramName: string): string {
  let dateStr: string;

  if (value instanceof Date) {
    if (isNaN(value.getTime())) {
      throw new NasaValidationError(
        `Invalid Date instance provided for parameter '${paramName}'.`,
        paramName,
        value
      );
    }
    dateStr = value.toISOString().split('T')[0]?.replace(/-/g, '') ?? '';
  } else {
    dateStr = String(value).trim().replace(/-/g, '');
  }

  if (!/^\d{8}$/.test(dateStr)) {
    throw new NasaValidationError(
      `Parameter '${paramName}' must be a valid date formatted as YYYYMMDD (8 digits). Received: ${value}`,
      paramName,
      value
    );
  }

  return dateStr;
}

/**
 * Service for querying NASA Prediction Of Worldwide Energy Resources (POWER) solar and climate APIs.
 */
export class PowerService {
  private readonly requestHandler: RequestHandler;

  /**
   * Creates an instance of `PowerService`.
   *
   * @param requestHandler - Function bound to client HTTP request execution logic.
   */
  constructor(requestHandler: RequestHandler) {
    this.requestHandler = requestHandler;
  }

  /**
   * Fetches daily solar and meteorology climate point data from NASA POWER API.
   *
   * Endpoint: `https://power.larc.nasa.gov/api/temporal/daily/point`
   *
   * @param options - Required options (`latitude`, `longitude`, `start`, `end`, `community`, `parameters`).
   * @returns Promise resolving to `PowerDailyPointResponse`.
   * @throws {@link NasaValidationError} If parameters fail validation checks.
   * @throws {@link NasaApiError} On HTTP request failure.
   * @throws {@link NasaRateLimitError} On rate limit exceeded.
   */
  public async getDailyPointData(options: PowerDailyPointOptions): Promise<PowerDailyPointResponse> {
    if (typeof options.latitude !== 'number' || isNaN(options.latitude) || options.latitude < -90 || options.latitude > 90) {
      throw new NasaValidationError(
        `Parameter 'latitude' must be a valid number between -90 and 90. Received: ${options.latitude}`,
        'latitude',
        options.latitude
      );
    }

    if (typeof options.longitude !== 'number' || isNaN(options.longitude) || options.longitude < -180 || options.longitude > 180) {
      throw new NasaValidationError(
        `Parameter 'longitude' must be a valid number between -180 and 180. Received: ${options.longitude}`,
        'longitude',
        options.longitude
      );
    }

    if (options.start === undefined || options.start === null) {
      throw new NasaValidationError(
        `Parameter 'start' is required for getDailyPointData.`,
        'start',
        options.start
      );
    }

    if (options.end === undefined || options.end === null) {
      throw new NasaValidationError(
        `Parameter 'end' is required for getDailyPointData.`,
        'end',
        options.end
      );
    }

    const startFormatted = formatPowerDate(options.start, 'start');
    const endFormatted = formatPowerDate(options.end, 'end');

    if (typeof options.community !== 'string' || options.community.trim().length === 0) {
      throw new NasaValidationError(
        `Parameter 'community' must be a non-empty string (e.g. 'ag', 're', 'sb'). Received: ${options.community}`,
        'community',
        options.community
      );
    }

    let parametersStr: string;
    if (Array.isArray(options.parameters)) {
      if (options.parameters.length === 0) {
        throw new NasaValidationError(
          `Parameter 'parameters' must contain at least one climate variable acronym string.`,
          'parameters',
          options.parameters
        );
      }
      parametersStr = options.parameters.join(',');
    } else if (typeof options.parameters === 'string' && options.parameters.trim().length > 0) {
      parametersStr = options.parameters.trim();
    } else {
      throw new NasaValidationError(
        `Parameter 'parameters' must be a non-empty string or array of climate variable acronyms. Received: ${options.parameters}`,
        'parameters',
        options.parameters
      );
    }

    const params: QueryParameters = {
      latitude: options.latitude,
      longitude: options.longitude,
      start: startFormatted,
      end: endFormatted,
      community: options.community.trim(),
      parameters: parametersStr,
      format: options.format ?? 'json',
    };

    return this.requestHandler<PowerDailyPointResponse>(POWER_DAILY_POINT_ENDPOINT, params);
  }
}
