/**
 * @fileoverview Service wrapper for NASA DONKI (Space Weather Database Of Notifications, Knowledge, Information) API.
 */

import { NasaValidationError } from '../core/errors.js';
import { QueryParameters } from '../utils/queryBuilder.js';
import { validateNasaDate } from '../utils/validators.js';
import {
  DonkiCME,
  DonkiGST,
  DonkiFLR,
  DonkiSEP,
  DonkiNotification,
  DonkiNotificationType,
} from '../types/donki.types.js';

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
  FLR: '/DONKI/FLR',
  SEP: '/DONKI/SEP',
  NOTIFICATIONS: '/DONKI/notifications',
} as const;

/**
 * Allowed notification type values for DONKI notifications endpoint.
 */
const VALID_NOTIFICATION_TYPES: DonkiNotificationType[] = [
  'all',
  'FLR',
  'SEP',
  'CME',
  'IPS',
  'MPC',
  'GST',
  'RBE',
  'report',
];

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

  /**
   * Fetches Solar Flare (FLR) space weather events within a specified date range.
   *
   * Endpoint: `/DONKI/FLR`
   *
   * @param startDate - Optional start date formatted as `YYYY-MM-DD` or a JavaScript `Date` instance.
   * @param endDate - Optional end date formatted as `YYYY-MM-DD` or a JavaScript `Date` instance.
   * @returns Promise resolving to an array of `DonkiFLR` objects.
   * @throws {@link NasaValidationError} If date validation fails.
   * @throws {@link NasaApiError} On HTTP request failure.
   * @throws {@link NasaRateLimitError} On rate limit exceeded.
   */
  public async getFLRs(
    startDate?: string | Date,
    endDate?: string | Date
  ): Promise<DonkiFLR[]> {
    const params: QueryParameters = {};

    if (startDate !== undefined) {
      params.startDate = validateNasaDate(startDate, 'startDate');
    }

    if (endDate !== undefined) {
      params.endDate = validateNasaDate(endDate, 'endDate');
    }

    const response = await this.requestHandler<DonkiFLR[]>(DONKI_ENDPOINTS.FLR, params);

    return response ?? [];
  }

  /**
   * Fetches Solar Energetic Particle (SEP) space weather events within a specified date range.
   *
   * Endpoint: `/DONKI/SEP`
   *
   * @param startDate - Optional start date formatted as `YYYY-MM-DD` or a JavaScript `Date` instance.
   * @param endDate - Optional end date formatted as `YYYY-MM-DD` or a JavaScript `Date` instance.
   * @returns Promise resolving to an array of `DonkiSEP` objects.
   * @throws {@link NasaValidationError} If date validation fails.
   * @throws {@link NasaApiError} On HTTP request failure.
   * @throws {@link NasaRateLimitError} On rate limit exceeded.
   */
  public async getSEPs(
    startDate?: string | Date,
    endDate?: string | Date
  ): Promise<DonkiSEP[]> {
    const params: QueryParameters = {};

    if (startDate !== undefined) {
      params.startDate = validateNasaDate(startDate, 'startDate');
    }

    if (endDate !== undefined) {
      params.endDate = validateNasaDate(endDate, 'endDate');
    }

    const response = await this.requestHandler<DonkiSEP[]>(DONKI_ENDPOINTS.SEP, params);

    return response ?? [];
  }

  /**
   * Fetches space weather notifications and activity reports within a specified date range and optional type.
   *
   * Endpoint: `/DONKI/notifications`
   *
   * @param startDate - Optional start date formatted as `YYYY-MM-DD` or a JavaScript `Date` instance.
   * @param endDate - Optional end date formatted as `YYYY-MM-DD` or a JavaScript `Date` instance.
   * @param type - Optional notification category filter ('all', 'FLR', 'SEP', 'CME', 'IPS', 'MPC', 'GST', 'RBE', 'report').
   * @returns Promise resolving to an array of `DonkiNotification` objects.
   * @throws {@link NasaValidationError} If date or notification type validation fails.
   * @throws {@link NasaApiError} On HTTP request failure.
   * @throws {@link NasaRateLimitError} On rate limit exceeded.
   */
  public async getNotifications(
    startDate?: string | Date,
    endDate?: string | Date,
    type?: DonkiNotificationType
  ): Promise<DonkiNotification[]> {
    const params: QueryParameters = {};

    if (startDate !== undefined) {
      params.startDate = validateNasaDate(startDate, 'startDate');
    }

    if (endDate !== undefined) {
      params.endDate = validateNasaDate(endDate, 'endDate');
    }

    if (type !== undefined) {
      if (!VALID_NOTIFICATION_TYPES.includes(type)) {
        throw new NasaValidationError(
          `Parameter 'type' must be one of: ${VALID_NOTIFICATION_TYPES.join(', ')}. Received: ${type}`,
          'type',
          type
        );
      }
      params.type = type;
    }

    const response = await this.requestHandler<DonkiNotification[]>(
      DONKI_ENDPOINTS.NOTIFICATIONS,
      params
    );

    return response ?? [];
  }
}
