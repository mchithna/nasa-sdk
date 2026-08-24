/**
 * @fileoverview Main entry point class for the NASA SDK.
 */

import { request, RequestOptions, DEFAULT_BASE_URL } from './core/httpClient.js';
import { RateLimitTracker } from './core/rateLimit.js';
import { QueryParameters } from './utils/queryBuilder.js';
import { ApodService } from './services/ApodService.js';
import { EpicService } from './services/EpicService.js';
import { MarsRoverService } from './services/MarsRoverService.js';
import { NeoService } from './services/NeoService.js';
import { DonkiService } from './services/DonkiService.js';
import { EonetService } from './services/EonetService.js';
import { MediaService } from './services/MediaService.js';
import { PowerService } from './services/PowerService.js';
import { TechportService } from './services/TechportService.js';
import { SsdService } from './services/SsdService.js';

/**
 * Configuration options for initializing a `NasaClient` instance.
 */
export interface NasaClientConfig {
  /**
   * NASA API key used to authenticate request endpoints.
   * Defaults to NASA's public `'DEMO_KEY'`.
   */
  apiKey?: string;

  /**
   * Optional base URL for the NASA API endpoints.
   * Defaults to `'https://api.nasa.gov'`.
   */
  baseUrl?: string;

  /**
   * Optional boolean flag to enable debug console logging.
   */
  debug?: boolean;
}

/**
 * Main client for interacting with NASA APIs.
 *
 * Provides access to rate limit metrics and central HTTP request execution.
 */
export class NasaClient {
  /**
   * The NASA API key configured for requests.
   */
  public readonly apiKey: string;

  /**
   * Base URL configured for NASA API requests.
   */
  public readonly baseUrl: string;

  /**
   * Boolean flag indicating whether debug logging is enabled.
   */
  public readonly debug: boolean;

  /**
   * Public `RateLimitTracker` instance allowing developers to inspect current rate limits (`nasa.rateLimits`).
   */
  public readonly rateLimits: RateLimitTracker;

  /**
   * Astronomy Picture of the Day (APOD) service interface (`nasa.apod`).
   */
  public readonly apod: ApodService;

  /**
   * Earth Polychromatic Imaging Camera (EPIC) service interface (`nasa.epic`).
   */
  public readonly epic: EpicService;

  /**
   * Mars Rover Photos and Manifests service interface (`nasa.marsRovers`).
   */
  public readonly marsRovers: MarsRoverService;

  /**
   * Near Earth Object (NeoWs Asteroids) service interface (`nasa.asteroids`).
   */
  public readonly asteroids: NeoService;

  /**
   * Space Weather Database (DONKI) service interface (`nasa.weather`).
   */
  public readonly weather: DonkiService;

  /**
   * Earth Observatory Natural Event Tracker (EONET v3) service interface (`nasa.earthEvents`).
   */
  public readonly earthEvents: EonetService;

  /**
   * NASA Image and Video Library service interface (`nasa.media`).
   */
  public readonly media: MediaService;

  /**
   * Prediction Of Worldwide Energy Resources (POWER) service interface (`nasa.power`).
   */
  public readonly power: PowerService;

  /**
   * NASA Technology Projects (TechPort) service interface (`nasa.techport`).
   */
  public readonly techport: TechportService;

  /**
   * Solar System Dynamics (JPL SSD) service interface (`nasa.ssd`).
   */
  public readonly ssd: SsdService;

  /**
   * Creates an instance of `NasaClient`.
   *
   * @param config - Optional configuration options object.
   */
  constructor(config: NasaClientConfig = {}) {
    this.apiKey = config.apiKey ?? 'DEMO_KEY';
    this.baseUrl = config.baseUrl ?? DEFAULT_BASE_URL;
    this.debug = config.debug ?? false;
    this.rateLimits = new RateLimitTracker();

    // Initialize services bound to internal _request handler
    this.apod = new ApodService(this._request.bind(this));
    this.epic = new EpicService(this._request.bind(this));
    this.marsRovers = new MarsRoverService(this._request.bind(this));
    this.asteroids = new NeoService(this._request.bind(this));
    this.weather = new DonkiService(this._request.bind(this));
    this.earthEvents = new EonetService(this._request.bind(this));
    this.media = new MediaService(this._request.bind(this));
    this.power = new PowerService(this._request.bind(this));
    this.techport = new TechportService(this._request.bind(this));
    this.ssd = new SsdService(this._request.bind(this));
  }

  /**
   * Private internal method that executes HTTP requests using the client's API key and rate limit tracker.
   *
   * @template T - Expected JSON response payload type.
   * @param endpoint - API endpoint path or full URL.
   * @param params - Optional query parameters.
   * @param fetchOptions - Optional native fetch request configuration options.
   * @returns Promise resolving to the typed JSON response payload of type `T`.
   */
  protected async _request<T>(
    endpoint: string,
    params: QueryParameters = {},
    fetchOptions?: RequestInit
  ): Promise<T> {
    if (this.debug) {
      console.log(`[NasaClient Debug] Executing request to: ${endpoint}`, params);
    }

    const options: RequestOptions = {
      endpoint,
      params,
      apiKey: this.apiKey,
      rateLimitTracker: this.rateLimits,
      baseUrl: this.baseUrl,
    };

    if (fetchOptions !== undefined) {
      options.fetchOptions = fetchOptions;
    }

    return request<T>(options);
  }
}
