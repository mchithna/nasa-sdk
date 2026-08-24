/**
 * @fileoverview Public API entry point for the nasa-sdk library.
 * Exports the primary `NasaClient` class as default and named export, alongside custom error classes,
 * rate limit tracking utilities, and helper functions.
 *
 * @packageDocumentation
 */

import { NasaClient } from './NasaClient.js';

// Main client default export
export default NasaClient;

// Main client named exports
export { NasaClient, type NasaClientConfig } from './NasaClient.js';

// APOD Service & Types
export { ApodService } from './services/ApodService.js';
export {
  type ApodResponse,
  type ApodOptions,
  type ApodDateRangeOptions,
} from './types/apod.types.js';

// EPIC Service & Types
export { EpicService } from './services/EpicService.js';
export {
  type EpicImageMetadata,
  type EpicCoordinates3D,
  type EpicLatLon,
  type EpicQuaternions,
  type EpicImageType,
  type EpicImageFormat,
} from './types/epic.types.js';

// Mars Rover Service & Types
export { MarsRoverService } from './services/MarsRoverService.js';
export {
  type MarsRoverName,
  type MarsCameraName,
  type MarsCameraInfo,
  type MarsRoverSummary,
  type MarsRoverPhoto,
  type MarsRoverPhotosResponse,
  type MarsManifestPhotoEntry,
  type MarsRoverManifest,
  type MarsRoverManifestResponse,
  type MarsRoverPhotosOptions,
} from './types/marsRover.types.js';

// NeoWs Asteroid Service & Types
export { NeoService } from './services/NeoService.js';
export {
  type NearEarthObject,
  type NeoFeedResponse,
  type CloseApproachData,
  type RelativeVelocity,
  type MissDistance,
  type EstimatedDiameter,
  type EstimatedDiameterRange,
} from './types/neo.types.js';

// DONKI Space Weather Service & Types
export { DonkiService } from './services/DonkiService.js';
export {
  type DonkiCME,
  type DonkiGST,
  type DonkiFLR,
  type DonkiSEP,
  type DonkiNotification,
  type DonkiNotificationType,
  type DonkiCMEAnalysis,
  type DonkiKpIndex,
  type DonkiEnlilModel,
  type DonkiEnlilImpact,
  type DonkiInstrument,
  type DonkiLinkedEvent,
  type DonkiDateQueryOptions,
} from './types/donki.types.js';

// EONET Earth Events Service & Types
export { EonetService } from './services/EonetService.js';
export {
  type EonetEvent,
  type EonetEventsResponse,
  type EonetEventsOptions,
  type EonetEventStatus,
  type EonetCategory,
  type EonetSource,
  type EonetGeometry,
} from './types/eonet.types.js';

// NASA Image and Video Library Service & Types
export { MediaService } from './services/MediaService.js';
export {
  type MediaSearchResponse,
  type MediaAssetResponse,
  type MediaSearchCollection,
  type MediaSearchItem,
  type MediaItemData,
  type MediaItemLink,
  type MediaAssetCollection,
  type MediaAssetFile,
  type MediaSearchOptions,
  type MediaType,
} from './types/media.types.js';

// NASA POWER Climate & Solar Service & Types
export { PowerService } from './services/PowerService.js';
export {
  type PowerDailyPointResponse,
  type PowerDailyPointProperties,
  type PowerDailyPointOptions,
  type PowerCommunity,
  type PowerParameterMeta,
  type PowerGeometry,
  type PowerHeader,
} from './types/power.types.js';

// NASA TechPort Technology Projects Service & Types
export { TechportService } from './services/TechportService.js';
export {
  type TechportProjectsResponse,
  type TechportProjectResponse,
  type TechportProjectSummary,
  type TechportProjectDetails,
  type TechportOrganization,
  type TechportTaxonomyNode,
  type TechportDestination,
} from './types/techport.types.js';

// NASA JPL Solar System Dynamics (SSD) Service & Types
export { SsdService } from './services/SsdService.js';
export {
  type SsdCloseApproachResponse,
  type SsdSentryResponse,
  type SsdCloseApproachOptions,
  type SsdSentryOptions,
  type SsdSentryObject,
  type SsdSignature,
} from './types/ssd.types.js';

// Custom Error classes
export {
  NasaError,
  NasaApiError,
  NasaRateLimitError,
  NasaValidationError,
} from './core/errors.js';

// Rate limiting utilities
export {
  RateLimitTracker,
  type RateLimitInfo,
} from './core/rateLimit.js';

// HTTP Client & request options
export {
  request,
  type RequestOptions,
  DEFAULT_BASE_URL,
} from './core/httpClient.js';

// Query string builder utilities & types
export {
  buildQueryString,
  type QueryParameters,
  type QueryParamValue,
} from './utils/queryBuilder.js';

// Validation helper utilities
export { validateNasaDate } from './utils/validators.js';
