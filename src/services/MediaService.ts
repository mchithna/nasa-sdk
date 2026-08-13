/**
 * @fileoverview Service wrapper for NASA Image and Video Library API (images-api.nasa.gov).
 */

import { NasaValidationError } from '../core/errors.js';
import { QueryParameters } from '../utils/queryBuilder.js';
import {
  MediaSearchOptions,
  MediaSearchResponse,
  MediaAssetResponse,
} from '../types/media.types.js';

/**
 * Function type signature for sending requests through the central HTTP client.
 */
export type RequestHandler = <T>(
  endpoint: string,
  params?: QueryParameters,
  fetchOptions?: RequestInit
) => Promise<T>;

/**
 * Direct full URL endpoints for NASA Image and Video Library service.
 */
const MEDIA_ENDPOINTS = {
  SEARCH: 'https://images-api.nasa.gov/search',
  ASSET: (nasaId: string) => `https://images-api.nasa.gov/asset/${encodeURIComponent(nasaId)}`,
} as const;

/**
 * Service for searching and retrieving media assets from NASA Image and Video Library.
 */
export class MediaService {
  private readonly requestHandler: RequestHandler;

  /**
   * Creates an instance of `MediaService`.
   *
   * @param requestHandler - Function bound to client HTTP request execution logic.
   */
  constructor(requestHandler: RequestHandler) {
    this.requestHandler = requestHandler;
  }

  /**
   * Searches NASA Image and Video Library for public images, videos, or audio assets.
   *
   * Endpoint: `https://images-api.nasa.gov/search`
   *
   * @param options - Search filter options (`q`, `media_type`, `year_start`, `year_end`, `center`, `keywords`, `page`).
   * @returns Promise resolving to `MediaSearchResponse`.
   * @throws {@link NasaValidationError} If parameter options fail validation checks.
   * @throws {@link NasaApiError} On HTTP request failure.
   * @throws {@link NasaRateLimitError} On rate limit exceeded.
   */
  public async search(options: MediaSearchOptions = {}): Promise<MediaSearchResponse> {
    const params: QueryParameters = {};

    if (options.q !== undefined && options.q.trim().length > 0) {
      params.q = options.q.trim();
    }

    if (options.media_type !== undefined) {
      if (Array.isArray(options.media_type)) {
        if (options.media_type.length > 0) {
          params.media_type = options.media_type.join(',');
        }
      } else if (typeof options.media_type === 'string' && options.media_type.trim().length > 0) {
        params.media_type = options.media_type.trim();
      }
    }

    const yearRegex = /^\d{4}$/;

    if (options.year_start !== undefined) {
      const yearStartStr = String(options.year_start).trim();
      if (!yearRegex.test(yearStartStr)) {
        throw new NasaValidationError(
          `Parameter 'year_start' must be a valid 4-digit year (YYYY). Received: ${options.year_start}`,
          'year_start',
          options.year_start
        );
      }
      params.year_start = yearStartStr;
    }

    if (options.year_end !== undefined) {
      const yearEndStr = String(options.year_end).trim();
      if (!yearRegex.test(yearEndStr)) {
        throw new NasaValidationError(
          `Parameter 'year_end' must be a valid 4-digit year (YYYY). Received: ${options.year_end}`,
          'year_end',
          options.year_end
        );
      }
      params.year_end = yearEndStr;
    }

    if (options.center !== undefined && options.center.trim().length > 0) {
      params.center = options.center.trim();
    }

    if (options.keywords !== undefined && options.keywords.trim().length > 0) {
      params.keywords = options.keywords.trim();
    }

    if (options.page !== undefined) {
      if (!Number.isInteger(options.page) || options.page <= 0) {
        throw new NasaValidationError(
          `Parameter 'page' must be a positive integer. Received: ${options.page}`,
          'page',
          options.page
        );
      }
      params.page = options.page;
    }

    return this.requestHandler<MediaSearchResponse>(MEDIA_ENDPOINTS.SEARCH, params);
  }

  /**
   * Fetches direct asset download manifest links (.jpg, .mp4, .mp3, etc.) for a specific NASA media item by `nasa_id`.
   *
   * Endpoint: `https://images-api.nasa.gov/asset/{nasa_id}`
   *
   * @param nasaId - Unique NASA media identifier (e.g. `'PIA12345'`).
   * @returns Promise resolving to `MediaAssetResponse`.
   * @throws {@link NasaValidationError} If `nasaId` is missing or empty.
   * @throws {@link NasaApiError} On HTTP request failure.
   * @throws {@link NasaRateLimitError} On rate limit exceeded.
   */
  public async getAsset(nasaId: string): Promise<MediaAssetResponse> {
    if (typeof nasaId !== 'string' || nasaId.trim().length === 0) {
      throw new NasaValidationError(
        `Parameter 'nasaId' must be a non-empty string. Received: ${nasaId}`,
        'nasaId',
        nasaId
      );
    }

    const cleanNasaId = nasaId.trim();
    const endpoint = MEDIA_ENDPOINTS.ASSET(cleanNasaId);

    return this.requestHandler<MediaAssetResponse>(endpoint);
  }
}
