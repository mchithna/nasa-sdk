/**
 * @fileoverview Service wrapper for NASA Mars Rover Photos and Manifest APIs.
 */

import { NasaValidationError } from '../core/errors.js';
import { QueryParameters } from '../utils/queryBuilder.js';
import { validateNasaDate } from '../utils/validators.js';
import {
  MarsRoverName,
  MarsRoverPhoto,
  MarsRoverPhotosResponse,
  MarsRoverPhotosOptions,
  MarsRoverManifest,
  MarsRoverManifestResponse,
} from '../types/marsRover.types.js';

/**
 * Function type signature for sending requests through the central HTTP client.
 */
export type RequestHandler = <T>(
  endpoint: string,
  params?: QueryParameters,
  fetchOptions?: RequestInit
) => Promise<T>;

/**
 * Helper to construct NASA Mars Rover API endpoint paths.
 */
const MARS_ROVER_ENDPOINTS = {
  PHOTOS: (rover: string) => `/mars-photos/api/v1/rovers/${encodeURIComponent(rover)}/photos`,
  MANIFEST: (rover: string) => `/mars-photos/api/v1/manifests/${encodeURIComponent(rover)}`,
} as const;

/**
 * Service for querying NASA Mars Rover photos and mission manifests.
 */
export class MarsRoverService {
  private readonly requestHandler: RequestHandler;

  /**
   * Creates an instance of `MarsRoverService`.
   *
   * @param requestHandler - Function bound to client HTTP request execution logic.
   */
  constructor(requestHandler: RequestHandler) {
    this.requestHandler = requestHandler;
  }

  /**
   * Fetches photos captured by a specific Mars rover (*Curiosity*, *Opportunity*, *Spirit*, *Perseverance*).
   *
   * Endpoint: `/mars-photos/api/v1/rovers/{rover}/photos`
   *
   * @param rover - Name of the Mars rover (e.g., `'curiosity'`, `'perseverance'`).
   * @param options - Filter options including `sol`, `earthDate`, `camera`, and `page`.
   * @returns Promise resolving to an array of `MarsRoverPhoto`.
   * @throws {@link NasaValidationError} If parameter options (rover name, sol, earthDate, page) are invalid.
   * @throws {@link NasaApiError} On HTTP request failure.
   * @throws {@link NasaRateLimitError} On rate limit exceeded.
   */
  public async getPhotos(
    rover: MarsRoverName,
    options: MarsRoverPhotosOptions = {}
  ): Promise<MarsRoverPhoto[]> {
    const roverName = this.validateRoverName(rover);
    const params: QueryParameters = {};

    if (options.sol !== undefined) {
      if (!Number.isInteger(options.sol) || options.sol < 0) {
        throw new NasaValidationError(
          `Parameter 'sol' must be a non-negative integer. Received: ${options.sol}`,
          'sol',
          options.sol
        );
      }
      params.sol = options.sol;
    }

    if (options.earthDate !== undefined) {
      params.earth_date = validateNasaDate(options.earthDate, 'earthDate');
    }

    if (options.camera !== undefined) {
      if (typeof options.camera !== 'string' || options.camera.trim().length === 0) {
        throw new NasaValidationError(
          `Parameter 'camera' must be a non-empty string. Received: ${options.camera}`,
          'camera',
          options.camera
        );
      }
      params.camera = options.camera.trim().toUpperCase();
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

    const endpoint = MARS_ROVER_ENDPOINTS.PHOTOS(roverName);
    const response = await this.requestHandler<MarsRoverPhotosResponse>(endpoint, params);

    return response.photos ?? [];
  }

  /**
   * Fetches the mission manifest details for a specific Mars rover.
   *
   * Endpoint: `/mars-photos/api/v1/manifests/{rover}`
   *
   * @param rover - Name of the Mars rover (e.g., `'curiosity'`, `'opportunity'`).
   * @returns Promise resolving to `MarsRoverManifest`.
   * @throws {@link NasaValidationError} If the rover name is invalid.
   * @throws {@link NasaApiError} On HTTP request failure.
   * @throws {@link NasaRateLimitError} On rate limit exceeded.
   */
  public async getManifest(rover: MarsRoverName): Promise<MarsRoverManifest> {
    const roverName = this.validateRoverName(rover);
    const endpoint = MARS_ROVER_ENDPOINTS.MANIFEST(roverName);

    const response = await this.requestHandler<MarsRoverManifestResponse>(endpoint);

    return response.photo_manifest;
  }

  /**
   * Validates and cleanses the rover name parameter.
   *
   * @param rover - Raw rover name string.
   * @returns Cleaned lower-case rover name string.
   * @throws {@link NasaValidationError} If rover name is missing or empty.
   */
  private validateRoverName(rover: MarsRoverName): string {
    if (typeof rover !== 'string' || rover.trim().length === 0) {
      throw new NasaValidationError(
        `Parameter 'rover' must be a non-empty string. Received: ${rover}`,
        'rover',
        rover
      );
    }
    return rover.trim().toLowerCase();
  }
}
