/**
 * @fileoverview Type definitions for NASA EPIC (Earth Polychromatic Imaging Camera) API.
 */

/**
 * 3D spatial coordinate vector (x, y, z in km).
 */
export interface EpicCoordinates3D {
  /**
   * X-axis spatial coordinate.
   */
  x: number;

  /**
   * Y-axis spatial coordinate.
   */
  y: number;

  /**
   * Z-axis spatial coordinate.
   */
  z: number;
}

/**
 * Centroid geographical coordinates on Earth.
 */
export interface EpicLatLon {
  /**
   * Latitude coordinate in degrees.
   */
  lat: number;

  /**
   * Longitude coordinate in degrees.
   */
  lon: number;
}

/**
 * Spacecraft attitude quaternions (q0, q1, q2, q3).
 */
export interface EpicQuaternions {
  /**
   * Quaternion scalar part (q0).
   */
  q0: number;

  /**
   * Quaternion vector component x (q1).
   */
  q1: number;

  /**
   * Quaternion vector component y (q2).
   */
  q2: number;

  /**
   * Quaternion vector component z (q3).
   */
  q3: number;
}

/**
 * Represents metadata for a single Earth observation image captured by EPIC on DSCOVR.
 */
export interface EpicImageMetadata {
  /**
   * Unique identifier string for the EPIC image capture (e.g. `"20230728003633"`).
   */
  identifier: string;

  /**
   * Textual description/caption of the Earth image.
   */
  caption: string;

  /**
   * Base image filename without extension (e.g. `"epic_1b_20230728003633"`).
   */
  image: string;

  /**
   * Data processing pipeline version tag.
   */
  version: string;

  /**
   * Geographical latitude and longitude of the Earth centroid in the image.
   */
  centroid_coordinates: EpicLatLon;

  /**
   * Position vector of DSCOVR spacecraft in J2000 coordinate system (km).
   */
  dscovr_j2000_position: EpicCoordinates3D;

  /**
   * Position vector of Sun-Earth Lagrange point 1 (L1) in J2000 coordinate system (km).
   */
  l1_j2000_position: EpicCoordinates3D;

  /**
   * Position vector of the Sun in J2000 coordinate system (km).
   */
  sun_j2000_position: EpicCoordinates3D;

  /**
   * Spacecraft attitude quaternions.
   */
  attitude_quaternions: EpicQuaternions;

  /**
   * UTC timestamp string of image acquisition in `YYYY-MM-DD HH:MM:SS` format.
   */
  date: string;
}

/**
 * Image color processing category for EPIC images.
 */
export type EpicImageType = 'natural' | 'enhanced';

/**
 * Supported image file download format.
 */
export type EpicImageFormat = 'png' | 'jpg';
