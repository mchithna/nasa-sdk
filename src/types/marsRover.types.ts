/**
 * @fileoverview Type definitions for NASA Mars Rover Photos and Manifest APIs.
 */

/**
 * Supported Mars rover names.
 */
export type MarsRoverName = 'curiosity' | 'opportunity' | 'spirit' | 'perseverance' | (string & {});

/**
 * Common camera instrument abbreviation names.
 */
export type MarsCameraName =
  | 'FHAZ'
  | 'RHAZ'
  | 'MAST'
  | 'CHEMCAM'
  | 'MAHLI'
  | 'MARDI'
  | 'NAVCAM'
  | 'PANCAM'
  | 'MINITES'
  | (string & {});

/**
 * Camera instrument metadata attached to a photo.
 */
export interface MarsCameraInfo {
  /**
   * Internal camera identifier.
   */
  id: number;

  /**
   * Camera abbreviation name.
   */
  name: string;

  /**
   * ID of the rover hosting the camera.
   */
  rover_id: number;

  /**
   * Full descriptive name of the camera instrument.
   */
  full_name: string;
}

/**
 * Summary details of a Mars rover spacecraft.
 */
export interface MarsRoverSummary {
  /**
   * Internal rover identifier.
   */
  id: number;

  /**
   * Name of the rover.
   */
  name: string;

  /**
   * Earth landing date (`YYYY-MM-DD`).
   */
  landing_date: string;

  /**
   * Earth launch date (`YYYY-MM-DD`).
   */
  launch_date: string;

  /**
   * Mission status (`'active'`, `'complete'`).
   */
  status: string;

  /**
   * Maximum Martian sol reached by the rover.
   */
  max_sol: number;

  /**
   * Maximum Earth date reached by the rover (`YYYY-MM-DD`).
   */
  max_date: string;

  /**
   * Total photos taken by the rover over its lifetime.
   */
  total_photos: number;

  /**
   * List of cameras equipped on the rover.
   */
  cameras: Array<{ name: string; full_name: string }>;
}

/**
 * Represents a single photo object returned by the Mars Rover Photos API.
 */
export interface MarsRoverPhoto {
  /**
   * Unique photo ID.
   */
  id: number;

  /**
   * Martian sol (day on Mars) when the photo was captured.
   */
  sol: number;

  /**
   * Metadata of the camera instrument that captured the photo.
   */
  camera: MarsCameraInfo;

  /**
   * Direct image source URL (`http` or `https`).
   */
  img_src: string;

  /**
   * Earth date when the photo was captured (`YYYY-MM-DD`).
   */
  earth_date: string;

  /**
   * Summary metadata of the rover.
   */
  rover: MarsRoverSummary;
}

/**
 * Wrapper object returned by the Mars Rover Photos API endpoint.
 */
export interface MarsRoverPhotosResponse {
  /**
   * List of photo objects.
   */
  photos: MarsRoverPhoto[];
}

/**
 * Single photo entry inside a rover mission manifest.
 */
export interface MarsManifestPhotoEntry {
  /**
   * Martian sol number.
   */
  sol: number;

  /**
   * Corresponding Earth date (`YYYY-MM-DD`).
   */
  earth_date: string;

  /**
   * Total number of photos taken on this sol.
   */
  total_photos: number;

  /**
   * Camera names active on this sol.
   */
  cameras: string[];
}

/**
 * Comprehensive mission manifest for a Mars rover.
 */
export interface MarsRoverManifest {
  /**
   * Name of the rover.
   */
  name: string;

  /**
   * Earth landing date (`YYYY-MM-DD`).
   */
  landing_date: string;

  /**
   * Earth launch date (`YYYY-MM-DD`).
   */
  launch_date: string;

  /**
   * Mission status (`'active'`, `'complete'`).
   */
  status: string;

  /**
   * Maximum Martian sol reached.
   */
  max_sol: number;

  /**
   * Maximum Earth date reached (`YYYY-MM-DD`).
   */
  max_date: string;

  /**
   * Total photos taken by the rover over its lifetime.
   */
  total_photos: number;

  /**
   * Array of photo entry summaries grouped by sol.
   */
  photos: MarsManifestPhotoEntry[];
}

/**
 * Wrapper object returned by the Mars Rover Manifest API endpoint.
 */
export interface MarsRoverManifestResponse {
  /**
   * Photo manifest details.
   */
  photo_manifest: MarsRoverManifest;
}

/**
 * Request options for querying Mars rover photos.
 */
export interface MarsRoverPhotosOptions {
  /**
   * Martian sol (day on Mars) since landing. Must be a non-negative integer.
   */
  sol?: number;

  /**
   * Earth date when photos were taken, formatted as `YYYY-MM-DD` or a JavaScript `Date` instance.
   */
  earthDate?: string | Date;

  /**
   * Filter photos by specific camera instrument.
   */
  camera?: MarsCameraName;

  /**
   * Page number for paginated photo results (25 photos per page).
   */
  page?: number;
}
