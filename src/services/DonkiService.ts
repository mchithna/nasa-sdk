/**
 * @fileoverview Service wrapper for NASA DONKI (Space Weather Database Of Notifications, Knowledge, Information) API.
 */

import { QueryParameters } from '../utils/queryBuilder.js';
import { validateNasaDate } from '../utils/validators.js';
import { DonkiCME, DonkiGST } from '../types/donki.types.js';

/**
 * Function type signature for executing requests through the central HTTP client.
 */
export type RequestHandler = <T>(
  endpoint: string,
  params?: QueryParameters,
  fetchOptions?: RequestInit
) => Promise<T>;

/**
 * API endpoints for NASA DONKI space weather service.
 */
const DONKI_ENDPOINTS = {
  CME: '/DONKI/CME',
  GST: '/DONKI/GST',
} as const;

/**
 * Service class for querying NASA Space Weather (DONKI) API endpoints.
 */
export class DonkiService {
  private readonly requestHandler: RequestHandler;

  /**
   * Creates an instance of `DonkiService`.
   *
   * @param requestHandler - Function bound to client HTTP request execution logic.
   */
  constructor(requestHandler: RequestHandler) {
    this.requestHandler = requestHandler;
  }

  /**
   * Fetches Coronal Mass Ejection (CME) space weather events within a specified date range.
   *
   * Endpoint: `/DONKI/CME`
   *
   * @param startDate - Optional start date formatted as `YYYY-MM-DD` or a JavaScript `Date` instance.
   * @param endDate - Optional end date formatted as `YYYY-MM-DD` or a JavaScript `Date` instance.
   * @returns Promise resolving to an array of `DonkiCME` objects.
   * @throws {@link NasaValidationError} If date validation fails.
   * @throws {@link NasaApiError} On HTTP request failure.
   * @throws {@link NasaRateLimitError} On rate limit exceeded.
   */
  public async getCMEs(
    startDate?: string | Date,
    endDate?: string | Date
  ): Promise<DonkiCME[]> {
    const params: QueryParameters = {};

    if (startDate !== undefined) {
      params.startDate = validateNasaDate(startDate, 'startDate');
    }

    if (endDate !== undefined) {
      params.endDate = validateNasaDate(endDate, 'endDate');
    }

    const response = await this.requestHandler<DonkiCME[]>(DONKI_ENDPOINTS.CME, params);

    return response ?? [];
  }

  /**
   * Fetches Geomagnetic Storm (GST) space weather events within a specified date range.
   *
   * Endpoint: `/DONKI/GST`
   *
   * @param startDate - Optional start date formatted as `YYYY-MM-DD` or a JavaScript `Date` instance.
   * @param endDate - Optional end date formatted as `YYYY-MM-DD` or a JavaScript `Date` instance.
   * @returns Promise resolving to an array of `DonkiGST` objects.
   * @throws {@link NasaValidationError} If date validation fails.
   * @throws {@link NasaApiError} On HTTP request failure.
   * @throws {@link NasaRateLimitError} On rate limit exceeded.
   */
  public async getGSTs(
    startDate?: string | Date,
    endDate?: string | Date
  ): Promise<DonkiGST[]> {
    const params: QueryParameters = {};

    if (startDate !== undefined) {
      params.startDate = validateNasaDate(startDate, 'startDate');
    }

    if (endDate !== undefined) {
      params.endDate = validateNasaDate(endDate, 'endDate');
    }

    const response = await this.requestHandler<DonkiGST[]>(DONKI_ENDPOINTS.GST, params);

    return response ?? [];
  }
}
