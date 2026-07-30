/**
 * @fileoverview Parameter validation utilities for the NASA SDK.
 */

import { NasaValidationError } from '../core/errors.js';

/**
 * Regular expression matching strict ISO 8601 `YYYY-MM-DD` date strings.
 */
const NASA_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Validates and formats a date input for NASA API requests.
 *
 * Accepts either a JavaScript `Date` instance or a string formatted strictly as `YYYY-MM-DD`.
 * - If a `Date` object is provided, verifies that it is a valid date and formats it to `YYYY-MM-DD`.
 * - If a string is provided, uses regex matching and timestamp parsing to ensure it strictly follows `YYYY-MM-DD` format and represents a real date.
 *
 * @param date - The date input as a string (`YYYY-MM-DD`) or a `Date` object.
 * @param paramName - Optional name of the parameter being validated (used for exception reporting).
 * @returns Validated date string formatted as `YYYY-MM-DD`.
 * @throws {@link NasaValidationError} If the date is invalid or does not match `YYYY-MM-DD` format.
 */
export function validateNasaDate(date: string | Date, paramName = 'date'): string {
  if (date instanceof Date) {
    if (isNaN(date.getTime())) {
      throw new NasaValidationError(
        `Invalid Date object provided for parameter '${paramName}'.`,
        paramName,
        date
      );
    }

    const isoString = date.toISOString();
    const formatted = isoString.split('T')[0];

    if (!formatted) {
      throw new NasaValidationError(
        `Failed to format Date object for parameter '${paramName}'.`,
        paramName,
        date
      );
    }

    return formatted;
  }

  if (typeof date === 'string') {
    const trimmed = date.trim();

    if (!NASA_DATE_REGEX.test(trimmed)) {
      throw new NasaValidationError(
        `Date parameter '${paramName}' must strictly follow YYYY-MM-DD format. Received: '${date}'`,
        paramName,
        date
      );
    }

    const timestamp = Date.parse(trimmed);
    if (isNaN(timestamp)) {
      throw new NasaValidationError(
        `Date parameter '${paramName}' is not a valid calendar date. Received: '${date}'`,
        paramName,
        date
      );
    }

    return trimmed;
  }

  throw new NasaValidationError(
    `Date parameter '${paramName}' must be a string or Date instance. Received type: '${typeof date}'`,
    paramName,
    date
  );
}
