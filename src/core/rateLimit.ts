/**
 * @fileoverview Rate limit tracking utility for NASA API requests.
 */

/**
 * Read-only snapshot of current NASA API rate limit metadata.
 */
export interface RateLimitInfo {
  /**
   * Total request quota allowed within the rate limit window, or `null` if unknown.
   */
  limit: number | null;

  /**
   * Remaining request quota available in the current rate limit window, or `null` if unknown.
   */
  remaining: number | null;

  /**
   * Epoch timestamp (in milliseconds) when the rate limit window resets, or `null` if unknown.
   */
  reset: number | null;
}

/**
 * Tracks rate limit headers received from NASA API HTTP responses.
 */
export class RateLimitTracker {
  private _limit: number | null = null;
  private _remaining: number | null = null;
  private _reset: number | null = null;

  /**
   * Total request quota allowed in the rate limit window, or `null` if unknown.
   */
  public get limit(): number | null {
    return this._limit;
  }

  /**
   * Remaining request quota available in the current rate limit window, or `null` if unknown.
   */
  public get remaining(): number | null {
    return this._remaining;
  }

  /**
   * Epoch timestamp (in milliseconds) when the rate limit window resets, or `null` if unknown.
   */
  public get reset(): number | null {
    return this._reset;
  }

  /**
   * Safely extracts and updates rate limit values from native fetch response headers.
   *
   * Checks for `X-RateLimit-Limit`, `X-RateLimit-Remaining`, and `X-RateLimit-Reset` headers.
   *
   * @param headers - Native fetch `Headers` object from an HTTP response.
   */
  public updateFromHeaders(headers: Headers): void {
    const limitHeader = headers.get('X-RateLimit-Limit') ?? headers.get('x-ratelimit-limit');
    if (limitHeader !== null) {
      const parsedLimit = parseInt(limitHeader, 10);
      if (!isNaN(parsedLimit)) {
        this._limit = parsedLimit;
      }
    }

    const remainingHeader = headers.get('X-RateLimit-Remaining') ?? headers.get('x-ratelimit-remaining');
    if (remainingHeader !== null) {
      const parsedRemaining = parseInt(remainingHeader, 10);
      if (!isNaN(parsedRemaining)) {
        this._remaining = parsedRemaining;
      }
    }

    const resetHeader = headers.get('X-RateLimit-Reset') ?? headers.get('x-ratelimit-reset');
    if (resetHeader !== null) {
      const parsedReset = parseInt(resetHeader, 10);
      if (!isNaN(parsedReset)) {
        // Convert seconds timestamp to milliseconds if necessary
        this._reset = parsedReset > 1e11 ? parsedReset : parsedReset * 1000;
      }
    }
  }

  /**
   * Returns a snapshot object of the current rate limit status.
   *
   * @returns A snapshot object containing current `limit`, `remaining`, and `reset` values.
   */
  public getInfo(): RateLimitInfo {
    return {
      limit: this._limit,
      remaining: this._remaining,
      reset: this._reset,
    };
  }
}
