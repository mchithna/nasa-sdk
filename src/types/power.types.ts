/**
 * @fileoverview Type definitions for NASA POWER (Prediction Of Worldwide Energy Resources) API.
 */

/**
 * Supported NASA POWER community classifications:
 * - `'ag'`: Agroclimatology
 * - `'re'`: Renewable Energy
 * - `'sb'`: Sustainable Buildings
 */
export type PowerCommunity = 'ag' | 're' | 'sb' | (string & {});

/**
 * Metadata for a climate parameter variable.
 */
export interface PowerParameterMeta {
  /**
   * Unit of measurement (e.g. `'C'`, `'m/s'`, `'kWh/m^2/day'`).
   */
  units: string;

  /**
   * Full descriptive long name of the climate parameter.
   */
  longname: string;
}

/**
 * Point geometry details.
 */
export interface PowerGeometry {
  /**
   * GeoJSON geometry type (e.g. `'Point'`).
   */
  type: string;

  /**
   * Geographical coordinates `[longitude, latitude, elevation]`.
   */
  coordinates: [number, number, number];
}

/**
 * Response header metadata.
 */
export interface PowerHeader {
  /**
   * Title description of the response data.
   */
  title: string;

  /**
   * API version info.
   */
  api: {
    version: string;
    name: string;
  };

  /**
   * Numerical value used to represent missing/fill data.
   */
  fill_value: number;

  /**
   * Start date string (`YYYYMMDD`).
   */
  start: string;

  /**
   * End date string (`YYYYMMDD`).
   */
  end: string;
}

/**
 * Properties container object for daily point climate data.
 */
export interface PowerDailyPointProperties {
  /**
   * Information dictionary mapping parameter acronym keys (e.g. `'T2M'`) to unit & name metadata.
   */
  parameterInformation: Record<string, PowerParameterMeta>;

  /**
   * Nested data dictionary mapping parameter acronym keys (e.g. `'T2M'`) -> date keys (`YYYYMMDD`) -> numerical values.
   */
  parameter: Record<string, Record<string, number>>;
}

/**
 * Response payload returned by the `/temporal/daily/point` endpoint.
 */
export interface PowerDailyPointResponse {
  /**
   * GeoJSON feature type (`'Feature'`).
   */
  type: string;

  /**
   * Geographical point geometry.
   */
  geometry: PowerGeometry;

  /**
   * Climate data properties and parameter values.
   */
  properties: PowerDailyPointProperties;

  /**
   * Response header metadata.
   */
  header: PowerHeader;

  /**
   * System messages or warning logs.
   */
  messages: string[];
}

/**
 * Request parameter options for querying NASA POWER daily point data.
 */
export interface PowerDailyPointOptions {
  /**
   * Point latitude coordinate (between `-90` and `90`).
   */
  latitude: number;

  /**
   * Point longitude coordinate (between `-180` and `180`).
   */
  longitude: number;

  /**
   * Start date formatted as a `YYYYMMDD` string, JavaScript `Date` instance, or number.
   */
  start: string | Date | number;

  /**
   * End date formatted as a `YYYYMMDD` string, JavaScript `Date` instance, or number.
   */
  end: string | Date | number;

  /**
   * User community classification (`'ag'`, `'re'`, or `'sb'`).
   */
  community: PowerCommunity;

  /**
   * Climate variable acronyms (string e.g. `'T2M,WS2M'` or array of string acronyms e.g. `['T2M', 'WS2M']`).
   */
  parameters: string | string[];

  /**
   * Output response format. Defaults to `'json'`.
   */
  format?: string;
}
