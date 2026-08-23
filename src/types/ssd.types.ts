/**
 * @fileoverview Type definitions for NASA JPL Solar System Dynamics (SSD) API.
 */

/**
 * Signature metadata attached to NASA JPL SSD response payloads.
 */
export interface SsdSignature {
  /**
   * API response schema version.
   */
  version: string;

  /**
   * Data provider attribution source.
   */
  source: string;
}

/**
 * Response payload returned by the `/cad.api` (Close Approach Data) endpoint.
 */
export interface SsdCloseApproachResponse {
  /**
   * Signature attribution metadata.
   */
  signature: SsdSignature;

  /**
   * Total count of close approach matching data rows.
   */
  count: number | string;

  /**
   * Column field headers corresponding to data rows (e.g. `['des', 'orbit_id', 'jd', 'cd', 'dist', 'dist_min', 'dist_max', 'v_rel', 'v_inf', 't_h_m_s', 'h']`).
   */
  fields: string[];

  /**
   * Two-dimensional array of record value rows matching the field columns.
   */
  data: string[][];
}

/**
 * Parameter options for querying small-body close approaches from NASA JPL SSD CAD API.
 */
export interface SsdCloseApproachOptions {
  /**
   * Minimum close approach date (`YYYY-MM-DD` or JavaScript `Date`). Maps to parameter `'date-min'`.
   */
  dateMin?: string | Date;

  /**
   * Maximum close approach date (`YYYY-MM-DD` or JavaScript `Date`). Maps to parameter `'date-max'`.
   */
  dateMax?: string | Date;

  /**
   * Maximum distance from body (e.g. `'10LD'` or `'0.05'` AU). Maps to parameter `'dist-max'`.
   */
  distMax?: string | number;

  /**
   * Target planetary body name (e.g. `'Earth'`, `'Mars'`, `'Mercury'`, `'Venus'`, `'Moon'`).
   */
  body?: string;

  /**
   * Flag to include full object name string. Maps to parameter `'fullname'`.
   */
  fullname?: boolean;

  /**
   * Maximum number of close approach records to return (positive integer).
   */
  limit?: number;
}

/**
 * Single asteroid impact risk monitoring record object returned by Sentry API.
 */
export interface SsdSentryObject {
  /**
   * Small-Body SPK-ID identifier.
   */
  spk: string;

  /**
   * Object designation string (e.g. `'2023 DW'`).
   */
  des: string;

  /**
   * Flag or string indicating if the object was removed from Sentry monitoring list.
   */
  is_removed?: string | boolean;

  /**
   * Cumulative Impact Probability string.
   */
  ip?: string;

  /**
   * Maximum Palermo Technical Impact Scale rating string.
   */
  ps_max?: string;

  /**
   * Maximum Torino Scale rating string.
   */
  ts_max?: string;

  /**
   * Relative infinity velocity string (km/s).
   */
  v_inf?: string;

  /**
   * Timestamp string of last optical observation.
   */
  last_obs?: string;

  /**
   * Julian date timestamp of last observation.
   */
  last_obs_jd?: string;
}

/**
 * Response payload returned by the `/sentry.api` endpoint.
 */
export interface SsdSentryResponse {
  /**
   * Signature attribution metadata.
   */
  signature: SsdSignature;

  /**
   * Total count of Sentry risk records.
   */
  count: number | string;

  /**
   * Array of Sentry impact risk object entries.
   */
  data: SsdSentryObject[];
}

/**
 * Parameter options for querying Sentry Earth impact risk monitoring data.
 */
export interface SsdSentryOptions {
  /**
   * Specific asteroid SPK-ID string or number.
   */
  spk?: string | number;

  /**
   * Specific asteroid designation string.
   */
  des?: string;

  /**
   * Filter objects with observations within the last specified days (positive integer).
   */
  days?: number;

  /**
   * Retrieve all Sentry objects.
   */
  all?: boolean;

  /**
   * Retrieve removed Sentry objects list.
   */
  removed?: boolean;
}
