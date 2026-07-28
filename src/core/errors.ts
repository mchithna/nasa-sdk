/**
 * @fileoverview Custom error classes for the NASA SDK.
 * Defines the exception hierarchy for handling API failures, rate limits, and validation errors.
 */

/**
 * Interface extending standard ErrorConstructor to safely support Node.js V8 stack trace capturing.
 */
interface NodeErrorConstructor {
  captureStackTrace?: (targetObject: object, constructorOpt?: Function) => void;
}

/**
 * Base error class for all exceptions thrown by the NASA SDK.
 * Extends the standard JavaScript `Error` class with proper prototype link and stack trace capturing.
 */
export class NasaError extends Error {
  /**
   * Creates an instance of `NasaError`.
   *
   * @param message - Descriptive human-readable error message.
   */
  constructor(message: string) {
    super(message);
    this.name = new.target.name;

    // Restore prototype chain for proper instanceof checks in transpiled JS environments
    Object.setPrototypeOf(this, new.target.prototype);

    // Capture standard V8 stack trace if supported in the environment
    const nodeError = Error as unknown as NodeErrorConstructor;
    if (typeof nodeError.captureStackTrace === 'function') {
      nodeError.captureStackTrace(this, new.target);
    }
  }
}

/**
 * Error thrown when an HTTP request to a NASA API returns a 4xx or 5xx status code.
 */
export class NasaApiError extends NasaError {
  /**
   * The HTTP status code returned by the NASA API server (e.g., 400, 403, 404, 500).
   */
  public readonly statusCode: number;

  /**
   * Optional parsed body or raw message payload returned by the NASA API server.
   */
  public readonly responseBody?: unknown;

  /**
   * Creates an instance of `NasaApiError`.
   *
   * @param message - Explanation of the API HTTP failure.
   * @param statusCode - The HTTP status code returned by the server.
   * @param responseBody - Optional response body contents received from the API response.
   */
  constructor(message: string, statusCode: number, responseBody?: unknown) {
    super(message);
    this.statusCode = statusCode;
    if (responseBody !== undefined) {
      this.responseBody = responseBody;
    }
  }
}

/**
 * Error thrown when a NASA API request exceeds the allowed rate limit quota.
 */
export class NasaRateLimitError extends NasaError {
  /**
   * The remaining rate limit count extracted from the `X-RateLimit-Remaining` HTTP response header,
   * or `null` if the header was omitted or invalid.
   */
  public readonly remainingLimit: number | null;

  /**
   * Creates an instance of `NasaRateLimitError`.
   *
   * @param message - Explanation of the rate limit violation.
   * @param remainingLimit - The parsed value of the `X-RateLimit-Remaining` header, or `null`.
   */
  constructor(message: string, remainingLimit: number | null = 0) {
    super(message);
    this.remainingLimit = remainingLimit;
  }
}

/**
 * Error thrown when input parameters passed to an SDK service or method fail validation checks.
 */
export class NasaValidationError extends NasaError {
  /**
   * The specific parameter name that failed validation, if applicable.
   */
  public readonly parameterName?: string;

  /**
   * The invalid value that was provided for the parameter, if applicable.
   */
  public readonly invalidValue?: unknown;

  /**
   * Creates an instance of `NasaValidationError`.
   *
   * @param message - Explanation of why validation failed.
   * @param parameterName - Optional name of the invalid parameter.
   * @param invalidValue - Optional value that caused the validation error.
   */
  constructor(message: string, parameterName?: string, invalidValue?: unknown) {
    super(message);
    if (parameterName !== undefined) {
      this.parameterName = parameterName;
    }
    if (invalidValue !== undefined) {
      this.invalidValue = invalidValue;
    }
  }
}
