/**
 * @fileoverview Type definitions for NASA EONET (Earth Observatory Natural Event Tracker v3) API.
 */

/**
 * Filter option for event status.
 */
export type EonetEventStatus = 'open' | 'closed' | 'all';

/**
 * Category classification metadata for an EONET event.
 */
export interface EonetCategory {
  /**
   * Category unique identifier (e.g. `'wildfires'`, `'severeStorms'`).
   */
  id: string;

  /**
   * Descriptive title of the category.
   */
  title: string;
}

/**
 * External news or observatory source reference.
 */
export interface EonetSource {
  /**
   * Source organization ID tag.
   */
  id: string;

  /**
   * Direct URL link to the original report source.
   */
  url: string;
}

/**
 * Spatial and temporal geometry data point for an event.
 */
export interface EonetGeometry {
  /**
   * Numerical magnitude measurement, if available (e.g. wind speed, area).
   */
  magnitudeValue: number | null;

  /**
   * Unit of measurement for magnitudeValue (e.g. `'kts'`, `'acres'`).
   */
  magnitudeUnit: string | null;

  /**
   * ISO 8601 UTC date timestamp of the measurement.
   */
  date: string;

  /**
   * GeoJSON spatial geometry type (e.g. `'Point'`, `'Polygon'`).
   */
  type: string;

  /**
   * GeoJSON coordinate array (`[longitude, latitude]`).
   */
  coordinates: number[] | number[][] | number[][][];
}

/**
 * Represents a single natural event tracked by NASA EONET.
 */
export interface EonetEvent {
  /**
   * Unique event identifier string (e.g. `'EONET_6241'`).
   */
  id: string;

  /**
   * Title of the event (e.g. `'Wildfire - Santa Barbara County, California'`).
   */
  title: string;

  /**
   * Optional description of the event.
   */
  description: string | null;

  /**
   * EONET web page link for the event.
   */
  link: string;

  /**
   * ISO timestamp string if the event is closed, or `null` if the event is active.
   */
  closed: string | null;

  /**
   * Categories assigned to this event.
   */
  categories: EonetCategory[];

  /**
   * Source references for event reports.
   */
  sources: EonetSource[];

  /**
   * Array of geographical coordinates and magnitude measurements over time.
   */
  geometry: EonetGeometry[];
}

/**
 * Response payload returned by the EONET events endpoint.
 */
export interface EonetEventsResponse {
  /**
   * Title header of the feed.
   */
  title: string;

  /**
   * Description of the feed.
   */
  description: string;

  /**
   * Link to EONET web service.
   */
  link: string;

  /**
   * Array of natural events matching the query filters.
   */
  events: EonetEvent[];
}

/**
 * Parameter options for querying natural events from EONET.
 */
export interface EonetEventsOptions {
  /**
   * Filter events by status: `'open'`, `'closed'`, or `'all'`.
   */
  status?: EonetEventStatus;

  /**
   * Maximum number of event items to return (must be a positive integer).
   */
  limit?: number;

  /**
   * Number of previous days from today to include in the query (must be a positive integer).
   */
  days?: number;
}
