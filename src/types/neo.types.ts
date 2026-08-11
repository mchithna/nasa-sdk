/**
 * @fileoverview Type definitions for NASA NeoWs (Near Earth Object Web Service) API.
 */

/**
 * Min/max diameter estimate range values.
 */
export interface EstimatedDiameterRange {
  /**
   * Minimum estimated diameter.
   */
  estimated_diameter_min: number;

  /**
   * Maximum estimated diameter.
   */
  estimated_diameter_max: number;
}

/**
 * Estimated diameter metrics across multiple units of measurement.
 */
export interface EstimatedDiameter {
  /**
   * Diameter range in kilometers.
   */
  kilometers: EstimatedDiameterRange;

  /**
   * Diameter range in meters.
   */
  meters: EstimatedDiameterRange;

  /**
   * Diameter range in miles.
   */
  miles: EstimatedDiameterRange;

  /**
   * Diameter range in feet.
   */
  feet: EstimatedDiameterRange;
}

/**
 * Relative velocity measurement metrics during close approach.
 */
export interface RelativeVelocity {
  /**
   * Relative velocity in kilometers per second.
   */
  kilometers_per_second: string;

  /**
   * Relative velocity in kilometers per hour.
   */
  kilometers_per_hour: string;

  /**
   * Relative velocity in miles per hour.
   */
  miles_per_hour: string;
}

/**
 * Miss distance measurement metrics during close approach.
 */
export interface MissDistance {
  /**
   * Miss distance in astronomical units (AU).
   */
  astronomical: string;

  /**
   * Miss distance in lunar units (LD).
   */
  lunar: string;

  /**
   * Miss distance in kilometers.
   */
  kilometers: string;

  /**
   * Miss distance in miles.
   */
  miles: string;
}

/**
 * Close approach event details for a Near Earth Object.
 */
export interface CloseApproachData {
  /**
   * Date string of close approach (`YYYY-MM-DD`).
   */
  close_approach_date: string;

  /**
   * Full timestamp string of close approach.
   */
  close_approach_date_full: string;

  /**
   * Epoch timestamp in milliseconds.
   */
  epoch_date_close_approach: number;

  /**
   * Relative velocity measurements.
   */
  relative_velocity: RelativeVelocity;

  /**
   * Miss distance measurements.
   */
  miss_distance: MissDistance;

  /**
   * Celestial body being orbited (e.g. `'Earth'`).
   */
  orbiting_body: string;
}

/**
 * Detailed metadata representing a single Near Earth Object (asteroid).
 */
export interface NearEarthObject {
  /**
   * Unique asteroid ID.
   */
  id: string;

  /**
   * NASA JPL NEO reference ID.
   */
  neo_reference_id: string;

  /**
   * Name designation of the asteroid.
   */
  name: string;

  /**
   * URL to official NASA JPL Small-Body Database entry.
   */
  nasa_jpl_url: string;

  /**
   * Absolute visual magnitude (H).
   */
  absolute_magnitude_h: number;

  /**
   * Estimated diameter range metrics.
   */
  estimated_diameter: EstimatedDiameter;

  /**
   * Indicates if the asteroid is classified as potentially hazardous to Earth.
   */
  is_potentially_hazardous_asteroid: boolean;

  /**
   * List of past and future close approach events.
   */
  close_approach_data: CloseApproachData[];

  /**
   * Indicates if the object is tracked by NASA Sentry Automated Impact Monitoring System.
   */
  is_sentry_object: boolean;
}

/**
 * Response payload returned by the Near Earth Object feed API endpoint.
 */
export interface NeoFeedResponse {
  /**
   * Total number of NEO objects returned in the feed.
   */
  element_count: number;

  /**
   * Map of dates (`YYYY-MM-DD`) to arrays of `NearEarthObject` items detected on that day.
   */
  near_earth_objects: Record<string, NearEarthObject[]>;
}
