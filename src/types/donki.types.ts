/**
 * @fileoverview Type definitions for NASA DONKI (Space Weather Database Of Notifications, Knowledge, Information) API.
 */

/**
 * Instrument details attached to a space weather event.
 */
export interface DonkiInstrument {
  /**
   * Display name of the observing instrument.
   */
  displayName: string;
}

/**
 * Impact prediction details from WSA-ENLIL solar wind model.
 */
export interface DonkiEnlilImpact {
  /**
   * Indicates if the CME is predicted to impact the target location.
   */
  isImpacting: boolean;

  /**
   * Target location name (e.g. `'Earth'`, `'Mars'`).
   */
  location: string;

  /**
   * Estimated arrival time string (ISO 8601).
   */
  arrivalTime: string;
}

/**
 * WSA-ENLIL simulation model metadata.
 */
export interface DonkiEnlilModel {
  /**
   * URL link to the ENLIL simulation model output.
   */
  modelURL: string;

  /**
   * Start time of the CME used in the simulation model.
   */
  cmeStartTime: string;

  /**
   * Predicted impacts for various locations.
   */
  impactList?: DonkiEnlilImpact[];
}

/**
 * Detailed trajectory and speed analysis for a Coronal Mass Ejection.
 */
export interface DonkiCMEAnalysis {
  /**
   * Time when CME reached 21.5 solar radii.
   */
  time21_5: string | null;

  /**
   * Latitude angle in degrees.
   */
  latitude: number | null;

  /**
   * Longitude angle in degrees.
   */
  longitude: number | null;

  /**
   * Half-angle spread of the CME in degrees.
   */
  halfAngle: number | null;

  /**
   * Speed of the CME in km/s.
   */
  speed: number | null;

  /**
   * CME type classification (e.g. `'C'`, `'S'`, `'R'`, `'O'`).
   */
  type: string;

  /**
   * Flag indicating if this analysis is deemed most accurate.
   */
  isMostAccurate: boolean;

  /**
   * Analyst notes.
   */
  note: string;

  /**
   * Data processing level.
   */
  levelOfData: number;

  /**
   * Direct URL link to analysis entry.
   */
  link: string;

  /**
   * ENLIL simulation model results.
   */
  enlilList?: DonkiEnlilModel[];
}

/**
 * Linked space weather activity event identifier.
 */
export interface DonkiLinkedEvent {
  /**
   * Linked event activity ID string.
   */
  activityID: string;
}

/**
 * Represents a Coronal Mass Ejection (CME) event object from NASA DONKI API.
 */
export interface DonkiCME {
  /**
   * Unique activity ID for the CME event.
   */
  activityID: string;

  /**
   * Catalog name (e.g. `'M2M_CATALOG'`).
   */
  catalog: string;

  /**
   * Event start time string (ISO 8601).
   */
  startTime: string;

  /**
   * Solar surface source location description.
   */
  sourceLocation: string;

  /**
   * Active region identifier number, if known.
   */
  activeRegionNum: number | null;

  /**
   * Direct URL link to the DONKI CME event web page.
   */
  link: string;

  /**
   * Additional event notes.
   */
  note: string;

  /**
   * Instruments used to observe the event.
   */
  instruments: DonkiInstrument[];

  /**
   * Array of physical analysis entries for the CME.
   */
  cmeAnalyses?: DonkiCMEAnalysis[];

  /**
   * Array of associated linked space weather events.
   */
  linkedEvents?: DonkiLinkedEvent[];
}

/**
 * Observed Kp geomagnetic index record.
 */
export interface DonkiKpIndex {
  /**
   * Timestamp of observation.
   */
  observedTime: string;

  /**
   * Kp index rating (0 to 9).
   */
  kpIndex: number;

  /**
   * Data source name.
   */
  source: string;
}

/**
 * Represents a Geomagnetic Storm (GST) event object from NASA DONKI API.
 */
export interface DonkiGST {
  /**
   * Unique activity ID for the GST event.
   */
  gstID: string;

  /**
   * Event start time string (ISO 8601).
   */
  startTime: string;

  /**
   * Observed Kp geomagnetic index readings during the storm.
   */
  allKpIndex?: DonkiKpIndex[];

  /**
   * Direct URL link to the DONKI GST event web page.
   */
  link: string;

  /**
   * Array of associated linked space weather events.
   */
  linkedEvents?: DonkiLinkedEvent[];
}

/**
 * Parameter options for querying space weather events by date range.
 */
export interface DonkiDateQueryOptions {
  /**
   * Optional start date for the query formatted as `YYYY-MM-DD` or a JavaScript `Date` instance.
   */
  startDate?: string | Date;

  /**
   * Optional end date for the query formatted as `YYYY-MM-DD` or a JavaScript `Date` instance.
   */
  endDate?: string | Date;
}
