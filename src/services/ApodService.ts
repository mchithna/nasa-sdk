/**
 * @fileoverview Service wrapper for NASA APOD (Astronomy Picture of the Day) API.
 */

import { NasaValidationError } from '../core/errors.js';
import { QueryParameters } from '../utils/queryBuilder.js';
import { validateNasaDate } from '../utils/validators.js';
import {
  ApodResponse,
  ApodOptions,
  ApodDateRangeOptions,
} from '../types/apod.types.js';

/**
 * Function type signature for sending requests through the client HTTP layer.
 */
export type RequestHandler = <T>(
  endpoint: string,
  params?: QueryParameters,
  fetchOptions?: RequestInit
) => Promise<T>;

/**
 * NASA APOD API endpoint path.
 */
const APOD_ENDPOINT = '/planetary/apod';

/**
 * Service for querying NASA's Astronomy Picture of the Day (APOD) API.
 */
export class ApodService {
  private readonly requestHandler: RequestHandler;

  /**
   * Creates an instance of `ApodService`.
   *
   * @param requestHandler - Function bound to client request execution logic.
   */
  constructor(requestHandler: RequestHandler) {
    this.requestHandler = requestHandler;
  }

  /**
   * Fetches today's Astronomy Picture of the Day.
   *
   * @param options - Optional request parameters (e.g. `thumbs`).
   * @returns Promise resolving to `ApodResponse`.
   * @throws {@link NasaApiError} On HTTP request failure.
   * @throws {@link NasaRateLimitError} On rate limit exceeded.
   */
  public async getToday(options: ApodOptions = {}): Promise<ApodResponse> {
    const params: QueryParameters = {};
    if (options.thumbs !== undefined) {
      params.thumbs = options.thumbs;
    }

    return this.requestHandler<ApodResponse>(APOD_ENDPOINT, params);
  }

  /**
   * Fetches the Astronomy Picture of the Day for a specific date.
   *
   * @param date - Target date as a `YYYY-MM-DD` string or JavaScript `Date` instance.
   * @param options - Optional request parameters (e.g. `thumbs`).
   * @returns Promise resolving to `ApodResponse`.
   * @throws {@link NasaValidationError} If the date format or calendar date is invalid.
   * @throws {@link NasaApiError} On HTTP request failure.
   */
  public async getByDate(
    date: string | Date,
    options: ApodOptions = {}
  ): Promise<ApodResponse> {
    const validDate = validateNasaDate(date, 'date');
    const params: QueryParameters = { date: validDate };

    if (options.thumbs !== undefined) {
      params.thumbs = options.thumbs;
    }

    return this.requestHandler<ApodResponse>(APOD_ENDPOINT, params);
  }

  /**
   * Fetches a specified count of randomly selected APOD entries.
   *
   * @param count - Positive integer number of random items to fetch.
   * @param options - Optional request parameters (e.g. `thumbs`).
   * @returns Promise resolving to an array of `ApodResponse`.
   * @throws {@link NasaValidationError} If `count` is not a positive integer.
   * @throws {@link NasaApiError} On HTTP request failure.
   */
  public async getRandom(
    count: number,
    options: ApodOptions = {}
  ): Promise<ApodResponse[]> {
    if (!Number.isInteger(count) || count <= 0) {
      throw new NasaValidationError(
        `Parameter 'count' must be a positive integer. Received: ${count}`,
        'count',
        count
      );
    }

    const params: QueryParameters = { count };
    if (options.thumbs !== undefined) {
      params.thumbs = options.thumbs;
    }

    return this.requestHandler<ApodResponse[]>(APOD_ENDPOINT, params);
  }

  /**
   * Fetches APOD entries across a specified date range.
   *
   * @param options - Date range parameters including `startDate` and optional `endDate`.
   * @returns Promise resolving to an array of `ApodResponse`.
   * @throws {@link NasaValidationError} If date validation fails.
   * @throws {@link NasaApiError} On HTTP request failure.
   */
  public async getDateRange(
    options: ApodDateRangeOptions
  ): Promise<ApodResponse[]> {
    const startDateFormatted = validateNasaDate(options.startDate, 'startDate');
    const params: QueryParameters = { start_date: startDateFormatted };

    if (options.endDate !== undefined) {
      params.end_date = validateNasaDate(options.endDate, 'endDate');
    }

    if (options.thumbs !== undefined) {
      params.thumbs = options.thumbs;
    }

    return this.requestHandler<ApodResponse[]>(APOD_ENDPOINT, params);
  }
}
