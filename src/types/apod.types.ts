/**
 * @fileoverview Type definitions for NASA APOD (Astronomy Picture of the Day) API.
 */

/**
 * Represents an Astronomy Picture of the Day (APOD) response payload from NASA.
 */
export interface ApodResponse {
  /**
   * Name of the copyright holder for the image/media asset, if copyrighted.
   */
  copyright?: string;

  /**
   * Date of the APOD entry in `YYYY-MM-DD` format.
   */
  date: string;

  /**
   * Comprehensive explanation of the image or media asset written by a professional astronomer.
   */
  explanation: string;

  /**
   * High-definition image URL, if available (image media types only).
   */
  hdurl?: string;

  /**
   * Media asset type (e.g., `'image'`, `'video'`).
   */
  media_type: 'image' | 'video' | string;

  /**
   * NASA APOD API service version tag.
   */
  service_version: string;

  /**
   * Title of the APOD entry.
   */
  title: string;

  /**
   * Standard resolution URL for viewing the image or embedded video player.
   */
  url: string;

  /**
   * Thumbnail image URL for video media types (returned when `thumbs` is `true`).
   */
  thumbnail_url?: string;
}

/**
 * Optional parameters for APOD request calls.
 */
export interface ApodOptions {
  /**
   * Return thumbnail URL for video media types. Defaults to `false`.
   */
  thumbs?: boolean;
}

/**
 * Parameter options for fetching APOD entries across a date range.
 */
export interface ApodDateRangeOptions extends ApodOptions {
  /**
   * Start date for the query in `YYYY-MM-DD` format or as a JavaScript `Date` instance.
   */
  startDate: string | Date;

  /**
   * Optional end date for the query in `YYYY-MM-DD` format or as a JavaScript `Date` instance.
   */
  endDate?: string | Date;
}
