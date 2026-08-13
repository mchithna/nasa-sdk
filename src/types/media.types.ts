/**
 * @fileoverview Type definitions for NASA Image and Video Library API (images-api.nasa.gov).
 */

/**
 * Supported media content types in NASA Image and Video Library.
 */
export type MediaType = 'image' | 'video' | 'audio';

/**
 * Metadata record describing a single NASA media item.
 */
export interface MediaItemData {
  /**
   * Unique NASA media asset identifier (e.g. `'PIA12345'`).
   */
  nasa_id: string;

  /**
   * Title of the media asset.
   */
  title: string;

  /**
   * Media content type (`'image'`, `'video'`, or `'audio'`).
   */
  media_type: MediaType | string;

  /**
   * ISO 8601 creation date string.
   */
  date_created: string;

  /**
   * Detailed textual description of the media asset.
   */
  description?: string;

  /**
   * Accessible 508-compliant description text.
   */
  description_508?: string;

  /**
   * NASA center that produced or manages the asset (e.g. `'JPL'`, `'KSC'`).
   */
  center?: string;

  /**
   * Associated search keywords.
   */
  keywords?: string[];

  /**
   * Secondary creator organization or author.
   */
  secondary_creator?: string;

  /**
   * Photographer or videographer credit.
   */
  photographer?: string;

  /**
   * Geographical location where the media was recorded.
   */
  location?: string;

  /**
   * Albums containing this asset.
   */
  album?: string[];
}

/**
 * Link entry attached to a media search result (e.g. preview thumbnail image URL).
 */
export interface MediaItemLink {
  /**
   * Direct HTTP URL to the media asset preview.
   */
  href: string;

  /**
   * Relationship type (e.g. `'preview'`, `'canonical'`).
   */
  rel: string;

  /**
   * Rendering type (e.g. `'image'`).
   */
  render?: string;
}

/**
 * Individual search result item containing data records and preview links.
 */
export interface MediaSearchItem {
  /**
   * Canonical URL of the item collection entry.
   */
  href: string;

  /**
   * Array of metadata data records.
   */
  data: MediaItemData[];

  /**
   * Array of preview links (thumbnails, etc.).
   */
  links?: MediaItemLink[];
}

/**
 * Collection wrapper object for search response payloads.
 */
export interface MediaSearchCollection {
  /**
   * Collection version tag.
   */
  version: string;

  /**
   * Canonical search query URL.
   */
  href: string;

  /**
   * Array of search result items.
   */
  items: MediaSearchItem[];

  /**
   * Metadata totals.
   */
  metadata?: {
    /**
     * Total number of matching search hits.
     */
    total_hits: number;
  };

  /**
   * Pagination navigation links.
   */
  links?: Array<{
    href: string;
    rel: string;
    prompt: string;
  }>;
}

/**
 * Root response object returned by `/search` endpoint.
 */
export interface MediaSearchResponse {
  /**
   * Search results collection wrapper.
   */
  collection: MediaSearchCollection;
}

/**
 * Single direct media file download link entry in an asset manifest.
 */
export interface MediaAssetFile {
  /**
   * Direct HTTP download URL for a media file variation (`.jpg`, `.mp4`, `.mp3`, `.orig.jpg`, etc.).
   */
  href: string;
}

/**
 * Collection wrapper object for asset manifest response payloads.
 */
export interface MediaAssetCollection {
  /**
   * Collection version tag.
   */
  version: string;

  /**
   * Canonical asset manifest query URL.
   */
  href: string;

  /**
   * Array of direct media asset file download URLs.
   */
  items: MediaAssetFile[];
}

/**
 * Root response object returned by `/asset/{nasa_id}` endpoint.
 */
export interface MediaAssetResponse {
  /**
   * Asset download manifest collection wrapper.
   */
  collection: MediaAssetCollection;
}

/**
 * Parameter options for searching the NASA Image and Video Library.
 */
export interface MediaSearchOptions {
  /**
   * Free-text search term query (e.g. `'apollo 11'`, `'mars rover'`, `'black hole'`).
   */
  q?: string;

  /**
   * Filter by media type (`'image'`, `'video'`, `'audio'` or an array of media types).
   */
  media_type?: MediaType | MediaType[];

  /**
   * Filter assets created starting in this year (format: `YYYY` or `number`).
   */
  year_start?: string | number;

  /**
   * Filter assets created ending in this year (format: `YYYY` or `number`).
   */
  year_end?: string | number;

  /**
   * Filter by NASA center (e.g. `'JPL'`, `'KSC'`, `'GSFC'`).
   */
  center?: string;

  /**
   * Filter by keyword string.
   */
  keywords?: string;

  /**
   * Page number for paginated search results (must be a positive integer).
   */
  page?: number;
}
