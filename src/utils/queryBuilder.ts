/**
 * @fileoverview Utility for serializing JavaScript objects into URL query parameter strings.
 */

/**
 * Acceptable raw query parameter value types prior to serialization.
 */
export type QueryParamValue =
  | string
  | number
  | boolean
  | Date
  | Array<string | number | boolean>
  | null
  | undefined;

/**
 * Map of parameter keys to raw parameter values.
 */
export type QueryParameters = Record<string, QueryParamValue>;

/**
 * Formats a `Date` object into an ISO 8601 date string (`YYYY-MM-DD`) required by NASA APIs.
 *
 * @param date - The Date instance to format.
 * @returns Date string formatted as `YYYY-MM-DD`.
 */
function formatDate(date: Date): string {
  return date.toISOString().split('T')[0] ?? '';
}

/**
 * Serializes an object of key-value parameters into a URL-encoded query string starting with `?`.
 *
 * - Filters out `undefined` and `null` values.
 * - Formats `Date` objects as `YYYY-MM-DD` strings.
 * - Converts arrays into comma-separated strings (`a,b,c`).
 * - Encodes string keys and values properly using standard URL encoding.
 * - Returns an empty string `""` if no parameters are present after filtering.
 *
 * @param params - Key-value object containing query parameters.
 * @returns Formatted query string prefixed with `?` or an empty string `""`.
 */
export function buildQueryString(params: QueryParameters): string {
  const searchParams = new URLSearchParams();

  // Iterate over all provided key-value pairs
  for (const [key, value] of Object.entries(params)) {
    // Skip undefined or null values
    if (value === null || value === undefined) {
      continue;
    }

    // Convert Date objects to YYYY-MM-DD format
    if (value instanceof Date) {
      searchParams.append(key, formatDate(value));
      continue;
    }

    // Join array elements with commas
    if (Array.isArray(value)) {
      if (value.length > 0) {
        searchParams.append(key, value.join(','));
      }
      continue;
    }

    // Convert booleans, numbers, and strings to string representation
    searchParams.append(key, String(value));
  }

  const queryString = searchParams.toString();

  // Return query string starting with '?' if parameters exist, otherwise return empty string
  return queryString.length > 0 ? `?${queryString}` : '';
}
