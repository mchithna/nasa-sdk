/**
 * @fileoverview Type definitions for NASA TechPort Technology Projects API.
 */

/**
 * Summary record for a NASA TechPort technology project.
 */
export interface TechportProjectSummary {
  /**
   * Unique NASA project ID number.
   */
  id: number;

  /**
   * ISO date string representing when the project was last updated.
   */
  lastUpdated: string;
}

/**
 * Response payload returned by `/techport/api/projects`.
 */
export interface TechportProjectsResponse {
  /**
   * Array of project summary items.
   */
  projects: TechportProjectSummary[];

  /**
   * Optional total count of matching projects.
   */
  totalCount?: number;
}

/**
 * NASA Technology Taxonomy node classification.
 */
export interface TechportTaxonomyNode {
  /**
   * Unique taxonomy node ID.
   */
  id: number;

  /**
   * Taxonomy title description.
   */
  title: string;
}

/**
 * Organization metadata for lead or supporting organizations.
 */
export interface TechportOrganization {
  /**
   * Unique organization ID.
   */
  id: number;

  /**
   * Name of the organization.
   */
  name: string;

  /**
   * Type of organization (e.g. `'Government'`, `'Commercial'`, `'University'`).
   */
  type?: string;
}

/**
 * Destination target for space technology development.
 */
export interface TechportDestination {
  /**
   * Destination ID.
   */
  id: number;

  /**
   * Destination name (e.g. `'Moon'`, `'Mars'`).
   */
  name: string;
}

/**
 * Detailed metadata attributes for a single NASA TechPort project.
 */
export interface TechportProjectDetails {
  /**
   * Unique NASA TechPort project ID.
   */
  id: number;

  /**
   * Title name of the technology project.
   */
  title: string;

  /**
   * Detailed textual description of the project goals.
   */
  description?: string;

  /**
   * Current status description (e.g. `'Active'`, `'Completed'`).
   */
  statusDescription?: string;

  /**
   * Project acronym.
   */
  acronym?: string;

  /**
   * ISO date string when the project was last updated.
   */
  lastUpdated?: string;

  /**
   * Year the project commenced.
   */
  startYear?: number;

  /**
   * Year the project completed or is planned to complete.
   */
  endYear?: number;

  /**
   * Summary of technological and societal benefits.
   */
  benefits?: string;

  /**
   * Technology taxonomy classification nodes assigned to this project.
   */
  primaryTaxonomyNodes?: TechportTaxonomyNode[];

  /**
   * Locations where development work is conducted.
   */
  workLocations?: string[];

  /**
   * Target space or planetary destinations.
   */
  destinations?: TechportDestination[];

  /**
   * Primary lead organization managing the project.
   */
  leadOrganization?: TechportOrganization;

  /**
   * Supporting co-funding or collaborative organizations.
   */
  supportingOrganizations?: TechportOrganization[];

  /**
   * NASA program managing the technology portfolio.
   */
  program?: {
    id: number;
    name: string;
  };
}

/**
 * Response payload returned by `/techport/api/projects/{projectId}`.
 */
export interface TechportProjectResponse {
  /**
   * Full project details object.
   */
  project: TechportProjectDetails;
}
