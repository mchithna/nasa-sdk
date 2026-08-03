/**
 * @fileoverview Service wrapper for NASA EPIC (Earth Polychromatic Imaging Camera) API.
 */

import { validateNasaDate } from '../utils/validators.js';
import { QueryParameters } from '../utils/queryBuilder.js';
import {
  EpicImageMetadata,
  EpicImageType,
  EpicImageFormat,
} from '../types/epic.types.js';

/**
 * Function type signature for executing requests through the central HTTP client.
 */
export type RequestHandler = <T>(
  endpoint: string,
  params?: QueryParameters,
  fetchOptions?: RequestInit
) => Promise<T>;

/**
 * API endpoints for EPIC imagery metadata.
 */
const EPIC_ENDPOINTS = {
  NATURAL_LATEST: '/EPIC/api/natural',
  NATURAL_BY_DATE: (date: string) => `/EPIC/api/natural/date/${date}`,
  ENHANCED_LATEST: '/EPIC/api/enhanced',
  ENHANCED_BY_DATE: (date: string) => `/EPIC/api/enhanced/date/${date}`,
} as const;

/**
 * Base URL for hosted EPIC archive image assets.
 */
const EPIC_ARCHIVE_BASE_URL = 'https://epic.gsfc.nasa.gov/archive';

/**
 * Service class for querying NASA's Earth Polychromatic Imaging Camera (EPIC) API endpoints.
 */
export class EpicService {
  private readonly requestHandler: RequestHandler;

  /**
   * Creates an instance of `EpicService`.
   *
   * @param requestHandler - Function bound to client HTTP request execution logic.
   */
  constructor(requestHandler: RequestHandler) {
    this.requestHandler = requestHandler;
  }

  /**
   * Fetches the latest natural color EPIC images of Earth.
   *
   * Endpoint: `/EPIC/api/natural`
   *
   * @returns Promise resolving to an array of `EpicImageMetadata`.
   * @throws {@link NasaApiError} On HTTP request failure.
   * @throws {@link NasaRateLimitError} On rate limit exceeded.
   */
  public async getLatestNatural(): Promise<EpicImageMetadata[]> {
    return this.requestHandler<EpicImageMetadata[]>(EPIC_ENDPOINTS.NATURAL_LATEST);
  }

  /**
   * Fetches natural color EPIC images captured on a specific date.
   *
   * Endpoint: `/EPIC/api/natural/date/{date}`
   *
   * @param date - Target date formatted as `YYYY-MM-DD` or a JavaScript `Date` instance.
   * @returns Promise resolving to an array of `EpicImageMetadata`.
   * @throws {@link NasaValidationError} If the date is invalid or improperly formatted.
   * @throws {@link NasaApiError} On HTTP request failure.
   */
  public async getNaturalByDate(date: string | Date): Promise<EpicImageMetadata[]> {
    const validDate = validateNasaDate(date, 'date');
    return this.requestHandler<EpicImageMetadata[]>(
      EPIC_ENDPOINTS.NATURAL_BY_DATE(validDate)
    );
  }

  /**
   * Fetches the latest enhanced color EPIC images of Earth.
   *
   * Endpoint: `/EPIC/api/enhanced`
   *
   * @returns Promise resolving to an array of `EpicImageMetadata`.
   * @throws {@link NasaApiError} On HTTP request failure.
   * @throws {@link NasaRateLimitError} On rate limit exceeded.
   */
  public async getLatestEnhanced(): Promise<EpicImageMetadata[]> {
    return this.requestHandler<EpicImageMetadata[]>(EPIC_ENDPOINTS.ENHANCED_LATEST);
  }

  /**
   * Fetches enhanced color EPIC images captured on a specific date.
   *
   * Endpoint: `/EPIC/api/enhanced/date/{date}`
   *
   * @param date - Target date formatted as `YYYY-MM-DD` or a JavaScript `Date` instance.
   * @returns Promise resolving to an array of `EpicImageMetadata`.
   * @throws {@link NasaValidationError} If the date is invalid or improperly formatted.
   * @throws {@link NasaApiError} On HTTP request failure.
   */
  public async getEnhancedByDate(date: string | Date): Promise<EpicImageMetadata[]> {
    const validDate = validateNasaDate(date, 'date');
    return this.requestHandler<EpicImageMetadata[]>(
      EPIC_ENDPOINTS.ENHANCED_BY_DATE(validDate)
    );
  }

  /**
   * Helper method to construct a direct URL for viewing or downloading a full EPIC Earth image asset.
   *
   * @param item - An `EpicImageMetadata` object returned from EPIC API responses.
   * @param type - Image processing color type (`'natural'` or `'enhanced'`). Defaults to `'natural'`.
   * @param format - Output image file format (`'png'` or `'jpg'`). Defaults to `'png'`.
   * @returns Full HTTP URL string pointing to the hosted image asset on `epic.gsfc.nasa.gov`.
   */
  public getImageUrl(
    item: EpicImageMetadata,
    type: EpicImageType = 'natural',
    format: EpicImageFormat = 'png'
  ): string {
    // Parse year, month, day from the item.date string (formatted as 'YYYY-MM-DD HH:MM:SS')
    const dateParts = item.date.split(' ')[0]?.split('-') ?? [];
    const year = dateParts[0] ?? '2023';
    const month = dateParts[1] ?? '01';
    const day = dateParts[2] ?? '01';

    return `${EPIC_ARCHIVE_BASE_URL}/${type}/${year}/${month}/${day}/${format}/${item.image}.${format}`;
  }
}
