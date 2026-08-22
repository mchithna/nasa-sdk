/**
 * @fileoverview Type definitions for NASA DONKI (Space Weather Database Of Notifications, Knowledge, Information) API.
 */

/**
 * Valid space weather notification type options.
 */
export type DonkiNotificationType =
  | 'all'
  | 'FLR'
  | 'SEP'
  | 'CME'
  | 'IPS'
  | 'MPC'
  | 'GST'
  | 'RBE'
  | 'report';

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
 * Represents a Solar Flare (FLR) event object from NASA DONKI API.
 */
export interface DonkiFLR {
  /**
   * Unique activity ID for the Solar Flare event.
   */
  flrID: string;

  /**
   * Instruments used to observe the event.
   */
  instruments: DonkiInstrument[];

  /**
   * Flare start timestamp (ISO 8601).
   */
  beginTime: string;

  /**
   * Flare peak intensity timestamp (ISO 8601).
   */
  peakTime: string;

  /**
   * Flare end timestamp (ISO 8601), or `null` if ongoing.
   */
  endTime: string | null;

  /**
   * Flare X-ray classification type (e.g. `'M3.0'`, `'X1.2'`).
   */
  classType: string;

  /**
   * Solar surface source location description.
   */
  sourceLocation: string;

  /**
   * Active region identifier number, if known.
   */
  activeRegionNum: number | null;

  /**
   * Array of associated linked space weather events.
   */
  linkedEvents?: DonkiLinkedEvent[];

  /**
   * Direct URL link to the DONKI FLR event web page.
   */
  link: string;

  /**
   * Additional event notes.
   */
  note: string;
}

/**
 * Represents a Solar Energetic Particle (SEP) event object from NASA DONKI API.
 */
export interface DonkiSEP {
  /**
   * Unique activity ID for the SEP event.
   */
  sepID: string;

  /**
   * Event detection timestamp (ISO 8601).
   */
  eventTime: string;

  /**
   * Instruments used to observe the event.
   */
  instruments: DonkiInstrument[];

  /**
   * Array of associated linked space weather events.
   */
  linkedEvents?: DonkiLinkedEvent[];

  /**
   * Direct URL link to the DONKI SEP event web page.
   */
  link: string;

  /**
   * Additional event notes.
   */
  note: string;
}

/**
 * Represents a Space Weather Notification report object from NASA DONKI API.
 */
export interface DonkiNotification {
  /**
   * Classification type of the notification (e.g. `'FLR'`, `'CME'`, `'GST'`).
   */
  messageType: string;

  /**
   * Unique notification message identifier string.
   */
  messageID: string;

  /**
   * Direct URL web link to the official report message.
   */
  messageURL: string;

  /**
   * Timestamp when the notification message was issued (ISO 8601).
   */
  messageIssueTime: string;

  /**
   * Full textual body content of the notification report.
   */
  messageBody: string;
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
