/**
 * @fileoverview Service wrapper for NASA TechPort (Technology Projects) API.
 */

import { NasaValidationError } from '../core/errors.js';
import { QueryParameters } from '../utils/queryBuilder.js';
import { validateNasaDate } from '../utils/validators.js';
import {
  TechportProjectsResponse,
  TechportProjectResponse,
} from '../types/techport.types.js';

/**
 * Function type signature for executing requests through the central HTTP client.
 */
export type RequestHandler = <T>(
  endpoint: string,
  params?: QueryParameters,
  fetchOptions?: RequestInit
) => Promise<T>;

/**
 * API endpoints for NASA TechPort technology project service.
 */
const TECHPORT_ENDPOINTS = {
  PROJECTS: '/techport/api/projects',
  PROJECT_BY_ID: (id: string | number) => `/techport/api/projects/${encodeURIComponent(String(id))}`,
} as const;

/**
 * Service class for querying NASA TechPort technology project portfolio APIs.
 */
export class TechportService {
  private readonly requestHandler: RequestHandler;

  /**
   * Creates an instance of `TechportService`.
   *
   * @param requestHandler - Function bound to client HTTP request execution logic.
   */
  constructor(requestHandler: RequestHandler) {
    this.requestHandler = requestHandler;
  }

  /**
   * Fetches a list of NASA technology project IDs and last updated timestamps.
   *
   * Endpoint: `/techport/api/projects`
   *
   * @param updatedSince - Optional date string (`YYYY-MM-DD`) or JavaScript `Date` instance to filter projects updated on or after this date.
   * @returns Promise resolving to `TechportProjectsResponse`.
   * @throws {@link NasaValidationError} If `updatedSince` date validation fails.
   * @throws {@link NasaApiError} On HTTP request failure.
   * @throws {@link NasaRateLimitError} On rate limit exceeded.
   */
  public async getProjects(updatedSince?: string | Date): Promise<TechportProjectsResponse> {
    const params: QueryParameters = {};

    if (updatedSince !== undefined) {
      params.updatedSince = validateNasaDate(updatedSince, 'updatedSince');
    }

    return this.requestHandler<TechportProjectsResponse>(TECHPORT_ENDPOINTS.PROJECTS, params);
  }

  /**
   * Fetches full metadata details for a specific NASA technology project by ID.
   *
   * Endpoint: `/techport/api/projects/{projectId}`
   *
   * @param projectId - Unique NASA TechPort project ID (number or non-empty string).
   * @returns Promise resolving to `TechportProjectResponse`.
   * @throws {@link NasaValidationError} If `projectId` is missing, empty, or invalid.
   * @throws {@link NasaApiError} On HTTP request failure.
   * @throws {@link NasaRateLimitError} On rate limit exceeded.
   */
  public async getProject(projectId: string | number): Promise<TechportProjectResponse> {
    if (projectId === undefined || projectId === null) {
      throw new NasaValidationError(
        `Parameter 'projectId' is required for getProject.`,
        'projectId',
        projectId
      );
    }

    const idStr = String(projectId).trim();
    if (idStr.length === 0) {
      throw new NasaValidationError(
        `Parameter 'projectId' must be a non-empty string or number. Received: ${projectId}`,
        'projectId',
        projectId
      );
    }

    const endpoint = TECHPORT_ENDPOINTS.PROJECT_BY_ID(idStr);

    return this.requestHandler<TechportProjectResponse>(endpoint);
  }
}
