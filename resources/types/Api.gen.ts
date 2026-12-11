/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

/** Visibility levels for posts */
export enum Visibility {
  Public = "public",
  Private = "private",
  Unlisted = "unlisted",
  OnlyAuthenticated = "only-authenticated",
}

/** Enumeration of transport modes */
export enum TransportMode {
  WALK = "WALK",
  BIKE = "BIKE",
  RENTAL = "RENTAL",
  CAR = "CAR",
  CAR_PARKING = "CAR_PARKING",
  CAR_DROPOFF = "CAR_DROPOFF",
  ODM = "ODM",
  FLEX = "FLEX",
  TRANSIT = "TRANSIT",
  TRAM = "TRAM",
  SUBWAY = "SUBWAY",
  FERRY = "FERRY",
  AIRPLANE = "AIRPLANE",
  SUBURBAN = "SUBURBAN",
  BUS = "BUS",
  COACH = "COACH",
  RAIL = "RAIL",
  HIGHSPEED_RAIL = "HIGHSPEED_RAIL",
  LONG_DISTANCE = "LONG_DISTANCE",
  NIGHT_RAIL = "NIGHT_RAIL",
  REGIONAL_FAST_RAIL = "REGIONAL_FAST_RAIL",
  REGIONAL_RAIL = "REGIONAL_RAIL",
  CABLE_CAR = "CABLE_CAR",
  FUNICULAR = "FUNICULAR",
  AERIAL_LIFT = "AERIAL_LIFT",
  OTHER = "OTHER",
  AREAL_LIFT = "AREAL_LIFT",
  METRO = "METRO",
}

/** Enum representing different travel roles */
export enum TravelRole {
  Deadhead = "deadhead",
  Operator = "operator",
  Catering = "catering",
}

/** Reasons for travel associated with transport posts */
export enum TravelReason {
  Commute = "commute",
  Business = "business",
  Leisure = "leisure",
  Crew = "crew",
  Errand = "errand",
  Other = "other",
}

export enum Feature {
  Registration = "registration",
  Invite = "invite",
  Horizon = "horizon",
  Telescope = "telescope",
}

/** Enumeration of notification types */
export enum NotificationType {
  PostLikedNotification = "PostLikedNotification",
  UserFollowedNotification = "UserFollowedNotification",
  TraewellingCrosspostFailedNotification = "TraewellingCrosspostFailedNotification",
  UserRequestedFollowNotification = "UserRequestedFollowNotification",
  ActivityPubUserFollowedNotification = "ActivityPubUserFollowedNotification",
  ActivityPubUserRequestedFollowNotification = "ActivityPubUserRequestedFollowNotification",
  ActivityPubPostLikedNotification = "ActivityPubPostLikedNotification",
  ActivityPubMentionNotification = "ActivityPubMentionNotification",
}

export enum MotisLocationType {
  ADDRESS = "ADDRESS",
  PLACE = "PLACE",
  STOP = "STOP",
}

/**
 * Admin Statistics DTO
 * Global statistics of this instance
 */
export interface AdminStatisticsDto {
  /**
   * Number of registered users
   * @example 42
   */
  users: number;
  /**
   * Users updated within the last month
   * @example 12
   */
  activeUsersMonth: number;
  /**
   * Number of posts
   * @example 1337
   */
  posts: number;
  /**
   * Posts created within the last month
   * @example 120
   */
  postsMonth: number;
  /**
   * Number of invites
   * @example 7
   */
  invites: number;
  /**
   * Number of known ActivityPub servers
   * @example 23
   */
  federatedServers: number;
  /**
   * ActivityPub servers seen within the last month
   * @example 9
   */
  federatedServersMonth: number;
  /**
   * Number of followers from other ActivityPub servers
   * @example 64
   */
  remoteFollowers: number;
  /**
   * Number of posts received from other ActivityPub servers
   * @example 512
   */
  remotePosts: number;
  /**
   * Remote posts received within the last month
   * @example 80
   */
  remotePostsMonth: number;
}

export interface AppConfigurationDto {
  /**
   * The name of the application
   * @example "Reisetagebuch"
   */
  appName: string;
  /** List of feature flags and their statuses */
  featureFlags: FeatureFlag[];
  /**
   * The version of the application
   * @example "1.0.0"
   */
  appVersion?: string;
  /**
   * Whether debug mode (APP_DEBUG) is enabled. Should be false in production.
   * @example false
   */
  isDebug?: boolean;
  /**
   * The configured app environment (APP_ENV). Should be "production" in production.
   * @example "production"
   */
  environment?: string;
}

/**
 * Authenticated User DTO
 * Data Transfer Object representing the authenticated user
 */
export interface AuthenticatedUserDto {
  /**
   * The unique identifier of the user
   * @format uuid
   */
  id: string;
  /**
   * The full name of the user
   * @example "John Doe"
   */
  name: string;
  /**
   * The username of the user
   * @example "john_doe"
   */
  username: string;
  /**
   * The email address of the user
   * @format email
   * @example "user@reisetagebu.ch"
   */
  email: string;
  /**
   * The URL of the user avatar image
   * @format uri
   * @example "https://example.com/avatars/john_doe.png"
   */
  avatar: string | null;
  /**
   * Indicates whether the user must verify their email address
   * @example false
   */
  mustVerifyEmail: boolean;
  /**
   * Indicates whether the user has permission to invite other users
   * @example true
   */
  canInviteUsers: boolean;
  /**
   * Indicates whether the user has connected their Traewelling account
   * @example false
   */
  traewellingConnected: boolean;
  /** Data Transfer Object representing user settings */
  settings: UserSettingsDto;
  /**
   * Indicates whether the user has administrative privileges on this instance
   * @example false
   */
  isAdmin: boolean;
  /**
   * Indicates whether the user has accepted the privacy policy currently in effect (true when no policy has been published)
   * @example true
   */
  hasAcceptedCurrentPrivacyPolicy: boolean;
}

/** Data Transfer Object for Departures at a Stop */
export interface DeparturesDto {
  /** Data Transfer Object for a Stop */
  stop: MotisStopDto;
  /** Collection of departure stop times */
  departures: StopTimeDto[];
}

/** Data Transfer Object for Departures Response */
export interface DeparturesResponseDto {
  /** Data Transfer Object for Departures at a Stop */
  departures: DeparturesDto;
  /** Filter modes applied to the request */
  modes: TransportMode[];
  /**
   * Time when the request was made
   * @format date-time
   */
  requestTime: string;
  /** Unique identifier for the request */
  requestIdentifier: string | null;
  /**
   * Latitude of the request location
   * @format float
   */
  requestLatitude: number;
  /**
   * Longitude of the request location
   * @format float
   */
  requestLongitude: number;
}

export interface FeatureFlag {
  name: Feature;
  /**
   * Indicates if the feature flag is enabled
   * @example true
   */
  enabled: boolean;
}

/** Pagination DTO specifically for posts */
export type FilteredPostPaginationDto = PostPaginationDto & {
  availableTags: string[];
  /** Array of post items on the current page */
  items: (LocationPost | BasePost | TransportPost)[];
};

/**
 * Imprint DTO
 * Data Transfer Object representing the configured imprint text
 */
export interface ImprintDto {
  /** The imprint content, rendered as free-form text */
  content: string | null;
}

export interface LikeResponseDto {
  /** Indicates if the post is liked by the user */
  likedByUser: boolean;
  /** Total number of likes on the post */
  likeCount: number;
}

/** Data Transfer Object for Location History */
export interface LocationHistoryDto {
  /** Collection of location history entries */
  locations: LocationHistoryEntryDto[];
  /** Collection of trip history entries */
  trips: TripHistoryEntryDto[];
}

/** Data Transfer Object for an Area in the Motis API */
export interface AreaDto {
  /** Name of the area */
  name: string;
  /** Administrative level of the area */
  adminLevel: number;
  /** Indicates if the area was matched to a known location */
  matched: boolean;
  /** Indicates if the area is unique (not shared with other locations) */
  unique: boolean | null;
  /** Indicates if the area is a default area (used when no specific area is matched) */
  default: boolean | null;
}

export interface GeocodeResponseEntry {
  type: MotisLocationType;
  /** An array of tokens representing parts of the location name or identifier */
  tokens: string[];
  /** The name of the location */
  name: string;
  /** A unique identifier for the location */
  identifier: string;
  /** The ID of the location */
  id: string | null;
  /**
   * The latitude of the location
   * @format float
   */
  lat: number;
  /**
   * The longitude of the location
   * @format float
   */
  lon: number;
  /** The level or floor of the location, if applicable */
  level: string | null;
  /** The street name of the location, if applicable */
  street: string | null;
  /** The house number of the location, if applicable */
  houseNumber: string | null;
  /** The ZIP code of the location, if applicable */
  zip: string | null;
  /** An array of area names or identifiers associated with the location */
  areas: AreaDto[];
  /**
   * The confidence score of the geocode result
   * @format float
   */
  score: number;
  /** An array of location identifiers */
  identifiers: LocationIdentifierDto[];
}

/** Data Transfer Object for a Leg of a Trip in the Motis API */
export interface LegDto {
  /** Enumeration of transport modes */
  mode: TransportMode;
  /** Data Transfer Object for a Stop Place in the Motis API */
  from: StopPlaceDto;
  /** Data Transfer Object for a Stop Place in the Motis API */
  to: StopPlaceDto;
  /** Duration of the leg in seconds */
  duration: number;
  /**
   * Start time of the leg, if available
   * @format date-time
   */
  startTime: string | null;
  /**
   * End time of the leg, if available
   * @format date-time
   */
  endTime: string | null;
  /**
   * Scheduled start time of the leg, if available
   * @format date-time
   */
  scheduledStartTime: string | null;
  /**
   * Scheduled end time of the leg, if available
   * @format date-time
   */
  scheduledEndTime: string | null;
  /** Indicates if the times are real-time or scheduled */
  realTime: boolean;
  /** Head sign for the leg, if available */
  headSign: string;
  /** Name of the agency associated with this leg, if available */
  agencyName: string | null;
  /** Identifier for the agency associated with this leg, if available */
  agencyId: string | null;
  /** Identifier for the trip associated with this leg */
  tripId: string;
  /** Short name for the route, if available */
  routeShortName: string;
  /** Long name for the route, if available */
  routeLongName: string | null;
  /** Short name for the trip, if available */
  tripShortName: string | null;
  /** Display name for the leg, if available */
  displayName: string | null;
  /** Color for the route, if available */
  routeColor: string | null;
  /** Text color for the route, if available */
  routeTextColor: string | null;
  /** Source of the leg information (e.g., "motis", "gtfs") */
  source: string;
  /** rtb extension: Name of the license covering this leg's source data, if known */
  xLicenseName: string | null;
  /** rtb extension: Name of the organization that issued this leg's source data, if known */
  xLicenseHumanName: string | null;
  /** rtb extension: URL with more information about the license, if known */
  xLicenseUrl: string | null;
  /** rtb extension: Attribution text to display for this leg's source data, if required */
  xLicenseAttribution: string | null;
  /** List of intermediate stops for the leg, if available */
  intermediateStops: StopPlaceDto[];
  /** The trip id of the next leg if this leg continues as another leg without a transfer, if available */
  continuesAs: string | null;
}

/** Data Transfer Object for a Stop */
export interface MotisStopDto {
  /** Unique identifier for the stop */
  stopId: string;
  /** Trip-specific identifier for the stop */
  tripStopId: string | null;
  /** Name of the stop */
  name: string;
  /**
   * Latitude of the stop
   * @format float
   */
  latitude: number;
  /**
   * Longitude of the stop
   * @format float
   */
  longitude: number;
  /** Distance to the stop in meters */
  distance: number | null;
}

/** Data Transfer Object for a Stop Place in the Motis API */
export type StopPlaceDto = MotisStopDto & {
  /**
   * Actual arrival time at the stop place, if available
   * @format date-time
   */
  arrival: string | null;
  /**
   * Actual departure time from the stop place, if available
   * @format date-time
   */
  departure: string | null;
  /**
   * Scheduled arrival time at the stop place
   * @format date-time
   */
  scheduledArrival: string | null;
  /**
   * Scheduled departure time from the stop place
   * @format date-time
   */
  scheduledDeparture: string | null;
  /** Indicates if the stop place is cancelled */
  cancelled: boolean | null;
  /** Scheduled track for the stop place, if available */
  scheduledTrack?: string | null;
  /** Actual track for the stop place, if available */
  track?: string | null;
};

/** Data Transfer Object for a Stop Time in the Motis API */
export interface StopTimeDto {
  /** Data Transfer Object for a Stop Place in the Motis API */
  place: StopPlaceDto;
  /** Enumeration of transport modes */
  mode: TransportMode;
  /** Indicates if the stop time is based on real-time data */
  realTime: boolean;
  /** Head sign for the stop time, if available */
  headSign: string;
  /** Name of the agency associated with this stop time, if available */
  agencyName: string | null;
  /** Identifier for the agency associated with this stop time, if available */
  agencyId: string | null;
  /** Identifier for the trip associated with this stop time */
  tripId: string;
  /** Short name for the route, if available */
  routeShortName: string;
  /** Long name for the route, if available */
  routeLongName: string | null;
  /** Short name for the trip, if available */
  tripShortName: string | null;
  /** Color for the route, if available */
  routeColor: string | null;
  /** Text color for the route, if available */
  routeTextColor: string | null;
  /** Display name for the stop time, if available */
  displayName: string | null;
  /** Source of the stop time information */
  source: string;
  /** Scheduled track for the stop time, if available */
  scheduledTrack?: string | null;
  /** Actual track for the stop time, if available */
  track?: string | null;
}

/** Data Transfer Object for a Trip in the Motis API */
export interface MotisTripDto {
  /** Total duration of the trip in seconds */
  duration: number;
  /**
   * Start time of the trip
   * @format date-time
   */
  startTime: string;
  /**
   * End time of the trip
   * @format date-time
   */
  endTime: string;
  /** Number of transfers during the trip */
  transfers: number;
  /** List of legs that make up the trip */
  legs: LegDto[];
}

/** Data for an ActivityPub mention notification */
export interface ActivityPubMentionData {
  /**
   * ActivityPub actor ID (URI) of the remote user who mentioned the local user
   * @format uri
   */
  actorId: string;
  /**
   * Preferred username of the remote user
   * @example "johndoe"
   */
  preferredUsername: string;
  /**
   * Display name of the remote user
   * @example "John Doe"
   */
  displayName?: string | null;
  /**
   * Avatar URL of the remote user
   * @format uri
   */
  iconUrl?: string | null;
  /**
   * Profile URL of the remote user
   * @format uri
   */
  profileUrl?: string | null;
  /**
   * Local ID of the AP post containing the mention
   * @format uuid
   */
  postId: string;
  /** Truncated body of the post containing the mention */
  postBody?: string | null;
}

/** Data for an ActivityPub post liked notification */
export interface ActivityPubPostLikedData {
  /**
   * ActivityPub actor ID (URI) of the remote user who liked the post
   * @format uri
   */
  actorId: string;
  /**
   * Preferred username of the remote user
   * @example "johndoe"
   */
  preferredUsername: string;
  /**
   * Display name of the remote user
   * @example "John Doe"
   */
  displayName?: string | null;
  /**
   * Avatar URL of the remote user
   * @format uri
   */
  iconUrl?: string | null;
  /**
   * Profile URL of the remote user
   * @format uri
   */
  profileUrl?: string | null;
  /**
   * ID of the liked post
   * @format uuid
   */
  postId: string;
  /** Body content of the liked post */
  postBody?: string | null;
  /** Summary of the liked post */
  postSummary?: string | null;
}

/** Data for an ActivityPub user followed notification */
export interface ActivityPubUserFollowedData {
  /**
   * ActivityPub actor ID (URI) of the remote follower
   * @format uri
   */
  followerActorId: string;
  /**
   * Preferred username of the remote follower
   * @example "johndoe"
   */
  followerPreferredUsername: string;
  /**
   * Display name of the remote follower
   * @example "John Doe"
   */
  followerDisplayName?: string | null;
  /**
   * Avatar URL of the remote follower
   * @format uri
   */
  followerIconUrl?: string | null;
  /**
   * Profile URL of the remote follower
   * @format uri
   */
  followerProfileUrl?: string | null;
}

/** Data for an ActivityPub follow request notification */
export interface ActivityPubUserRequestedFollowData {
  /** ID of the pending ActivityPub follow request */
  followRequestId: string;
  /**
   * ActivityPub actor ID (URI) of the remote follower
   * @format uri
   */
  followerActorId: string;
  /**
   * Preferred username of the remote follower
   * @example "johndoe"
   */
  followerPreferredUsername: string;
  /**
   * Display name of the remote follower
   * @example "John Doe"
   */
  followerDisplayName?: string | null;
  /**
   * Avatar URL of the remote follower
   * @format uri
   */
  followerIconUrl?: string | null;
  /**
   * Profile URL of the remote follower
   * @format uri
   */
  followerProfileUrl?: string | null;
}

/** A wrapper for notification data */
export interface NotificationWrapper {
  /**
   * Unique identifier for the notification
   * @format uuid
   */
  id: string;
  /** Enumeration of notification types */
  type: NotificationType;
  /**
   * Timestamp when the notification was created
   * @format date-time
   */
  createdAt: string;
  /**
   * Timestamp when the notification was last updated
   * @format date-time
   */
  updatedAt: string;
  /**
   * Timestamp when the notification was read
   * @format date-time
   */
  readAt: string | null;
  /** Additional data associated with the notification */
  data:
    | PostLikedData
    | UserFollowedData
    | ActivityPubUserFollowedData
    | ActivityPubPostLikedData
    | null;
}

/** Data for a post liked notification */
export interface PostLikedData {
  /**
   * ID of the liked post
   * @format uuid
   */
  postId: string;
  /**
   * Body content of the liked post
   * @format text
   */
  postBody: string;
  /**
   * ID of the user who liked the post
   * @format uuid
   */
  likedByUserId: string;
  /**
   * Username of the user who liked the post
   * @example "johndoe"
   */
  likedByUserName: string;
  /**
   * Display name of the user who liked the post
   * @example "John Doe"
   */
  likedByUserDisplayName: string;
  /**
   * Avatar URL of the user who liked the post
   * @format uri
   */
  likedByUserAvatarUrl: string;
  /** Optional summary of the liked post */
  postSummary: string | null;
}

/** Data for a traewelling crosspost failed notification */
export interface TraewellingCrosspostFailedData {
  /**
   * ID of the liked post
   * @format uuid
   */
  postId: string;
  /**
   * Error message describing the reason for the crosspost failure
   * @format text
   */
  errorMessage?: string;
}

/** Data for a user followed notification */
export interface UserFollowedData {
  /**
   * ID of the user who followed you
   * @format uuid
   */
  followerUserId: string;
  /**
   * Username of the user who followed you
   * @example "johndoe"
   */
  followerUserName: string;
  /**
   * Display name of the user who followed you
   * @example "John Doe"
   */
  followerUserDisplayName: string;
  /**
   * Avatar URL of the user who followed you
   * @format uri
   */
  followerUserAvatarUrl: string;
}

/** Data for a user requested follow notification */
export interface UserRequestedFollowData {
  /**
   * ID of the user who followed you
   * @format uuid
   */
  followerUserId: string;
  /**
   * Username of the user who followed you
   * @example "johndoe"
   */
  followerUserName: string;
  /**
   * Display name of the user who followed you
   * @example "John Doe"
   */
  followerUserDisplayName: string;
  /**
   * Avatar URL of the user who followed you
   * @format uri
   */
  followerUserAvatarUrl: string;
}

/** A generic pagination DTO */
export interface PaginationDto {
  /** Number of items per page */
  perPage: number;
  /** Cursor for the next page */
  nextCursor: string | null;
  /** Cursor for the previous page */
  previousCursor: string | null;
}

/** Pagination DTO specifically for posts */
export type PostPaginationDto = PaginationDto & {
  /** Array of post items on the current page */
  items: (LocationPost | BasePost | TransportPost)[];
};

/**
 * Privacy Policy DTO
 * Data Transfer Object representing a versioned privacy policy
 */
export interface PrivacyPolicyDto {
  /**
   * The unique identifier of this privacy policy version
   * @format uuid
   */
  id: string;
  /** The privacy policy content, rendered as free-form text */
  content: string;
  /**
   * The point in time from which this version is (or will be) in effect
   * @format date-time
   */
  validFrom: string;
  /**
   * When the requesting user accepted this version, if authenticated and accepted
   * @format date-time
   */
  acceptedAt?: string | null;
}

export interface RemoteActorProfileDto {
  /** The remote actor's ActivityPub id */
  actorId: string;
  /** The remote actor's display name */
  displayName: string | null;
  /** The remote actor's preferred username */
  preferredUsername: string | null;
  /** The remote actor's sanitized profile summary */
  summary: string | null;
  /** The remote actor's avatar URL */
  iconUrl: string | null;
  /** The remote actor's public profile URL */
  profileUrl: string | null;
  /** The current follow state for this actor, if any */
  followState: string | null;
}

export interface RemoteFollowDto {
  /** The remote actor's ActivityPub id */
  actorId: string;
  /** The state of the follow request */
  state: string;
  /**
   * When the follow request was created
   * @format date-time
   */
  createdAt: string | null;
  /** The remote actor's display name */
  displayName: string | null;
  /** The remote actor's preferred username */
  preferredUsername: string | null;
  /** The remote actor's avatar URL */
  iconUrl: string | null;
  /** The remote actor's public profile URL */
  profileUrl: string | null;
}

export interface RemoteFollowerDto {
  /** The remote actor's ActivityPub id */
  actorId: string;
  /**
   * When the follow was received
   * @format date-time
   */
  createdAt: string | null;
  /** The remote actor's display name */
  displayName: string | null;
  /** The remote actor's preferred username */
  preferredUsername: string | null;
  /** The remote actor's avatar URL */
  iconUrl: string | null;
  /** The remote actor's public profile URL */
  profileUrl: string | null;
}

/** Data Transfer Object for Request Location */
export interface RequestLocationDto {
  /** Number of locations fetched */
  fetched: number;
  /** Number of locations to fetch */
  toFetch: number;
  /**
   * Last update time of the request location data
   * @format date-time
   */
  updatedAt: string;
  /**
   * Last time a request was made for location data
   * @format date-time
   */
  lastRequestedAt: string | null;
}

/** Data Transfer Object for Stopovers Response */
export interface StopoversResponseDto {
  /** Data Transfer Object for a Trip in the Motis API */
  trip: MotisTripDto;
  /**
   * Start time of the trip
   * @format date-time
   */
  startTime: string;
  /** Identifier for the start location */
  startId: string;
  /** Unique identifier for the trip */
  tripId: string;
}

/**
 * Authenticated User Token DTO
 * Data Transfer Object representing the authenticated user
 */
export interface TokenResponseDto {
  /**
   * The access token for the authenticated user
   * @example "eyJ"
   */
  token: string;
  /** Data Transfer Object representing the authenticated user */
  user: AuthenticatedUserDto;
  /**
   * The expiration time of the token
   * @format date-time
   * @example "2024-12-31T23:59:59Z"
   */
  expiresAt?: string;
}

/** Data Transfer Object for Trip Creation Response */
export interface TripCreationResponseDto {
  /**
   * The identifier of the created trip (foreign trip id)
   * @example "trip_12345"
   */
  tripId: string;
  /**
   * The identifier of the starting location of the trip
   * @example "loc_67890"
   */
  startId: string;
  /**
   * The departure time of the trip in ISO 8601 format
   * @example "2024-07-01T10:00:00Z"
   */
  startTime: string;
}

/**
 * User Settings DTO
 * Data Transfer Object representing user settings
 */
export interface UserSettingsDto {
  /**
   * Radius for Motis suggestions in meters
   * @example 500
   */
  motisRadius: number | null;
  /**
   * Requires follow request
   * @example true
   */
  requiresFollowRequest: boolean;
  /**
   * Hide posts after x days
   * @example 0.25
   */
  hidePostsAfter: number | null;
}

export interface BasePostRequest {
  /**
   * ID of the pot. Required if post is edited.
   * @format uuid
   */
  id?: string;
  body?: any;
  /** Visibility levels for posts */
  visibility: Visibility;
  /** Reasons for travel associated with transport posts */
  travelReason: TravelReason;
  tags?: string[];
  vehicleIds?: string[];
}

/** Request to upload an image */
export interface ImageUploadRequest {
  /**
   * Image file to upload (max 2MB)
   * @format binary
   */
  image?: File;
}

/** Request to update the instance imprint */
export interface ImprintUpdateRequest {
  /** The imprint content */
  content: string | null;
}

export type LocationPostRequest = BasePostRequest & {
  /** @format uuid */
  location: string;
  /** @format date-time */
  visitedAt: string | null;
};

/** Request to publish a new privacy policy version */
export interface PrivacyPolicyStoreRequest {
  /** The privacy policy content */
  content: string;
  /**
   * The point in time from which this version takes effect. Must not be in the past.
   * @format date-time
   */
  validFrom: string;
}

/**
 * Profile Update Request
 * Request schema for updating user profile information
 */
export interface ProfileUpdateRequest {
  /**
   * The full name of the user
   * @maxLength 255
   * @example "John Doe"
   */
  name: string;
  /**
   * The email address of the user (lowercase)
   * @format email
   * @maxLength 255
   * @example "mail@example.com"
   */
  email: string;
}

/** Request to update user settings */
export interface SettingsUpdateRequest {
  /**
   * Radius for Motis suggestions in meters (allowed values: 50, 100, 200, 300, 400, 500)
   * @example 100
   */
  motisRadius?: 50 | 100 | 200 | 300 | 400 | 500 | null;
  /** Requires following request */
  requiresFollowRequest?: boolean | null;
  /** Hide posts after x days */
  hidePostsAfter?: 0.25 | 0.5 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 14 | 30 | null;
}

export interface StopoverLogRequest {
  /**
   * The client-observed time at which the arrival/departure occurred, in ISO 8601 format. Using the time observed on the device (rather than the time the request reaches the server) keeps the logged time accurate under poor network reception.
   * @format date-time
   * @example "2024-08-01T10:00:00Z"
   */
  timestamp: string;
}

export interface StoreInviteCodeRequest {
  /**
   * The expiration date of the invite code
   * @format date-time
   */
  expires_at?: string | null;
}

export interface StoreTripRequest {
  /** The mode of transport for the trip. */
  mode:
    | "WALK"
    | "BIKE"
    | "RENTAL"
    | "CAR"
    | "CAR_PARKING"
    | "CAR_DROPOFF"
    | "ODM"
    | "FLEX"
    | "TRANSIT"
    | "TRAM"
    | "SUBWAY"
    | "FERRY"
    | "AIRPLANE"
    | "SUBURBAN"
    | "BUS"
    | "COACH"
    | "RAIL"
    | "HIGHSPEED_RAIL"
    | "LONG_DISTANCE"
    | "NIGHT_RAIL"
    | "REGIONAL_FAST_RAIL"
    | "REGIONAL_RAIL"
    | "CABLE_CAR"
    | "FUNICULAR"
    | "AERIAL_LIFT"
    | "OTHER"
    | "AREAL_LIFT"
    | "METRO";
  /** The name of the line. */
  lineName?: string | null;
  /** The long name of the route. */
  routeLongName?: string | null;
  /** The short name of the trip. */
  tripShortName?: string | null;
  /** The display name of the trip. */
  displayName?: string | null;
  /** The origin location of the trip. */
  origin: string;
  /** The type of identifier used for the origin (id or identifier). */
  originType?: string | null;
  /** The destination location of the trip. */
  destination: string;
  /** The type of identifier used for the destination (id or identifier). */
  destinationType?: string | null;
  /**
   * The departure time of the trip.
   * @format date-time
   */
  departureTime: string;
  /**
   * The arrival time of the trip.
   * @format date-time
   */
  arrivalTime: string;
  /** An array of stops for the trip. */
  stops?:
    | {
        /** The identifier of the stop. */
        identifier?: string;
        /** The type of identifier used for the stop (id or identifier). */
        identifierType?: string | null;
        /** The order of the stop in the trip sequence. */
        order?: number;
      }[]
    | null;
}

export type TransportPostRequest = BasePostRequest & {
  tripId: string;
  startId: string;
  /** @format date-time */
  startTime: string;
  stopId: string;
  /** @format date-time */
  stopTime: string;
  vehicleIds?: string[];
  travelRole?: TravelRole | null;
  metaTripId?: string | null;
};

export interface TransportPostExitUpdateRequest {
  /**
   * The ID of the transport trip stop, the user wants to exit at.
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  stopId: string;
}

export interface TransportTimesUpdateRequest {
  /**
   * The manually set departure time for the transport post.
   * @format date-time
   * @example "2024-08-01T10:00:00Z"
   */
  manualDepartureTime?: string | null;
  /**
   * The manually set arrival time for the transport post.
   * @format date-time
   * @example "2024-08-01T12:00:00Z"
   */
  manualArrivalTime?: string | null;
}

/** Request to upload a GPX or GeoJSON track file */
export interface TransportTrackUploadRequest {
  /**
   * GPX or GeoJSON track file (max 5MB)
   * @format binary
   */
  track: File;
}

/** Request to update user profile */
export interface UpdateProfileRequest {
  /**
   * Full name of the user
   * @maxLength 255
   */
  name: string;
  /**
   * Biography of the user
   * @maxLength 500
   */
  bio?: string | null;
  /**
   * Website URL of the user
   * @format uri
   * @maxLength 255
   */
  website?: string | null;
}

/** Countries a user has visited or merely travelled through */
export interface CountriesDto {
  /** ISO A2 codes of countries the user has visited (location post, or a transport post origin/destination) */
  visited: string[];
  /** ISO A2 codes of countries the user has only travelled through (crossed by a non-flight transport post route, without a stop) */
  transitedOnly: string[];
}

/** H3 cells a user has visited */
export interface H3CellsDto {
  /** H3 indexes as hex strings, covered by a waypoint, location post or transport post route */
  cells: string[];
}

/** Region a user has visited most */
export interface H3FocusDto {
  /** Resolution 4 H3 index (hex) containing the most visited cells, null if nothing was visited yet */
  cell: string | null;
}

export interface InviteDto {
  /** The unique identifier of the invite code */
  id: string;
  /**
   * The creation timestamp of the invite code
   * @format date-time
   */
  createdAt: string | null;
  /**
   * The expiration timestamp of the invite code
   * @format date-time
   */
  expiresAt: string | null;
  /**
   * The timestamp when the invite code was used
   * @format date-time
   */
  usedAt: string | null;
}

/** Location Data Object */
export interface LocationDto {
  /**
   * Location ID
   * @format uuid
   */
  id: string;
  /** Name of the location */
  name: string;
  /**
   * Latitude of the location
   * @format float
   */
  latitude: number;
  /**
   * Longitude of the location
   * @format float
   */
  longitude: number;
  /** Distance to the location in meters */
  distance: number | null;
  /** List of location identifiers */
  identifiers: LocationIdentifierDto[];
  /** List of location tags */
  tags: LocationTagDto[];
  /** Emoji representing the location based on its tags */
  emoji: string;
}

/** Location History Entry Data Transfer Object */
export interface LocationHistoryEntryDto {
  /**
   * Location ID
   * @format uuid
   */
  id: string;
  /** Name of the location */
  name: string | null;
  /**
   * Latitude of the location
   * @format float
   */
  latitude: number;
  /**
   * Longitude of the location
   * @format float
   */
  longitude: number;
  /** Type of the location history entry */
  type: string;
  /**
   * Timestamp of the location history entry in ISO 8601 format
   * @format date-time
   */
  timestamp: string;
}

/** Location Identifier Data Object */
export interface LocationIdentifierDto {
  /** Type of the location identifier */
  type: string;
  /** Origin of the location identifier */
  origin: string;
  /** The location identifier value */
  identifier: string;
}

/** Location Tag Data Object */
export interface LocationTagDto {
  /** Key of the location tag */
  key: string;
  /** Value of the location tag */
  value: string;
}

/** Base Post Resource */
export interface BasePost {
  /**
   * Post ID
   * @format uuid
   */
  id: string;
  /** User Data Object */
  user: UserDto;
  /** Post body content */
  body: string | null;
  /** Visibility levels for posts */
  visibility: Visibility;
  /**
   * Post published at timestamp
   * @format date-time
   */
  publishedAt: string;
  /**
   * Post created at timestamp
   * @format date-time
   */
  createdAt: string;
  /**
   * Post updated at timestamp
   * @format date-time
   */
  updatedAt: string;
  /** List of hashtags associated with the post */
  hashTags: string[];
  /** Number of likes on the post */
  likesCount: number;
  /** Indicates if the post is liked by the current user */
  likedByUser: boolean;
  /** Additional meta information associated with the post */
  metaInfos: Record<string, string | string[]>;
  /** Original URL for posts from the fediverse */
  sourceUrl?: string | null;
}

/** Location Post Resource */
export type LocationPost = BasePost & {
  /** Location Data Object */
  location: LocationDto;
  /** Reason for travel associated with the location post */
  travelReason: TravelReason | null;
  /** @format date-time */
  visitedAt: string | null;
};

/** Transport Post Resource */
export type TransportPost = BasePost & {
  /** Data Transfer Object for a Transport Trip Stop */
  originStop: StopDto;
  /** Data Transfer Object for a Transport Trip Stop */
  destinationStop: StopDto;
  /** Data Transfer Object for a Transport Trip */
  trip: TripDto;
  /**
   * Manually specified departure time in ISO 8601 format
   * @format date-time
   */
  manualDepartureTime: string | null;
  /**
   * Manually specified arrival time in ISO 8601 format
   * @format date-time
   */
  manualArrivalTime: string | null;
  /** Reason for travel associated with the transport post */
  travelReason: TravelReason | null;
  /** Distance traveled in meters */
  distance: number;
  /** Duration of the trip in seconds */
  duration: number;
  /** User-uploaded track geometry as GeoJSON */
  userGeometry: object | null;
};

/** Data Transfer Object for a Transport Trip Stop */
export interface StopDto {
  /**
   * Unique identifier for the stop
   * @format uuid
   */
  id: string;
  /** Name of the stop */
  name: string;
  /** Location Data Object */
  location: LocationDto;
  /**
   * Scheduled arrival time in ISO 8601 format
   * @format date-time
   */
  arrivalTime: string | null;
  /**
   * Scheduled departure time in ISO 8601 format
   * @format date-time
   */
  departureTime: string | null;
  /** Arrival delay in seconds */
  arrivalDelay: number | null;
  /** Departure delay in seconds */
  departureDelay: number | null;
}

/** A single stopover of a transport post journey, including the user-logged actual arrival/departure */
export interface TransportPostStopoverDto {
  /**
   * Unique identifier for the stop
   * @format uuid
   */
  id: string;
  /** Location Data Object */
  location: LocationDto;
  /** Sequence number of the stop within the trip */
  sequence: number;
  /**
   * Scheduled arrival time in ISO 8601 format
   * @format date-time
   */
  scheduledArrivalTime: string | null;
  /**
   * Scheduled departure time in ISO 8601 format
   * @format date-time
   */
  scheduledDepartureTime: string | null;
  /** Arrival delay in seconds */
  arrivalDelay: number | null;
  /** Departure delay in seconds */
  departureDelay: number | null;
  /**
   * User-logged actual arrival time in ISO 8601 format
   * @format date-time
   */
  manualArrivalTime: string | null;
  /**
   * User-logged actual departure time in ISO 8601 format
   * @format date-time
   */
  manualDepartureTime: string | null;
  /** Whether this stopover is cancelled, per real-time data */
  cancelled: boolean;
  /** Scheduled track/platform for the stopover, if available */
  scheduledTrack?: string | null;
  /** actual track/platform for the stopover, if available */
  track?: string | null;
}

/** Data Transfer Object for a Transport Trip */
export interface TripDto {
  /**
   * Unique identifier for the trip
   * @format uuid
   */
  id: string;
  /** Foreign identifier for the trip */
  foreignId: string | null;
  /** Enumeration of transport modes */
  mode: TransportMode;
  /** Name of the line */
  lineName: string | null;
  /** Long name of the route */
  routeLongName: string | null;
  /** Short name of the trip */
  tripShortName: string | null;
  /** Display name of the trip */
  displayName: string | null;
  /** Color of the route in HEX format */
  routeColor: string | null;
  /** Text color of the route in HEX format */
  routeTextColor: string | null;
  /** Name of the license covering this trip's source data, if known */
  licenseName: string | null;
  /** Name of the organization that issued this trip's source data, if known */
  licenseHumanName: string | null;
  /** URL with more information about the license, if known */
  licenseUrl: string | null;
  /** Attribution text to display for this trip's source data, if required */
  licenseAttribution: string | null;
}

/** Trip History Entry Data Transfer Object */
export interface TripHistoryEntryDto {
  /**
   * Transport Post ID
   * @format uuid
   */
  id: string;
  /** Geometry of the trip as a GeoJSON LineString */
  geometry: object | null;
  /** Data Transfer Object for a Transport Trip */
  trip: TripDto;
}

/** User Data Object */
export interface UserDto {
  /**
   * User ID
   * @format uuid
   */
  id: string;
  /** Full name of the user */
  name: string;
  /** Username of the user */
  username: string;
  /**
   * URL of the user avatar image
   * @format uri
   */
  avatar: string | null;
  /**
   * MimeType of the user header image
   * @format uri
   */
  avatarMimeType?: string | null;
  /**
   * URL of the user header image
   * @format uri
   */
  header: string | null;
  /**
   * MimeType of the user header image
   * @format uri
   */
  headerMimeType?: string | null;
  /** Biography of the user */
  bio: string | null;
  /**
   * Website URL of the user
   * @format uri
   */
  website: string | null;
  /** Indicates if the current user is following this user */
  isFollowed?: boolean;
  /** Indicates if the current user has requested to follow this user */
  isFollowRequested?: boolean;
  /** Indicates if following this user requires approval */
  requiresFollowRequest?: boolean;
  /** User Statistics Data Object */
  statistics: UserStatisticsDto;
  /** Public Key PEM */
  publicKeyPem?: string;
  /**
   * Account creation timestamp
   * @format date-time
   */
  createdAt: string;
  /**
   * External profile URL for federated actors; null for local users
   * @format uri
   */
  profileUrl?: string | null;
}

/** User Statistics Data Object */
export interface UserStatisticsDto {
  /**
   * Total number of posts by the user
   * @format int32
   */
  postsCount: number;
  /**
   * Number of transport-related posts by the user
   * @format int32
   */
  transportPostsCount: number;
  /**
   * Number of location-related posts by the user
   * @format int32
   */
  locationPostsCount: number;
  /**
   * Number of followers the user has
   * @format int32
   */
  followersCount: number;
  /**
   * Number of users the user is following
   * @format int32
   */
  followingCount: number;
  /**
   * Total distance travelled by the user in meters
   * @format int32
   */
  travelledDistance: number;
  /**
   * Total duration of travel by the user in seconds
   * @format int32
   */
  travelledDuration: number;
  /**
   * Number of distinct countries visited by the user
   * @format int32
   */
  visitedCountriesCount: number;
  /**
   * Number of distinct locations visited by the user
   * @format int32
   */
  visitedLocationsCount: number;
}

import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  HeadersDefaults,
  ResponseType,
} from "axios";
import axios from "axios";

export type QueryParamsType = Record<string | number, any>;

export interface FullRequestParams
  extends Omit<AxiosRequestConfig, "data" | "params" | "url" | "responseType"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseType;
  /** request body */
  body?: unknown;
}

export type RequestParams = Omit<
  FullRequestParams,
  "body" | "method" | "query" | "path"
>;

export interface ApiConfig<SecurityDataType = unknown>
  extends Omit<AxiosRequestConfig, "data" | "cancelToken"> {
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<AxiosRequestConfig | void> | AxiosRequestConfig | void;
  secure?: boolean;
  format?: ResponseType;
}

export enum ContentType {
  Json = "application/json",
  JsonApi = "application/vnd.api+json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}

export class HttpClient<SecurityDataType = unknown> {
  public instance: AxiosInstance;
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private secure?: boolean;
  private format?: ResponseType;

  constructor({
    securityWorker,
    secure,
    format,
    ...axiosConfig
  }: ApiConfig<SecurityDataType> = {}) {
    this.instance = axios.create({
      ...axiosConfig,
      baseURL: axiosConfig.baseURL || "http://localhost/api",
    });
    this.secure = secure;
    this.format = format;
    this.securityWorker = securityWorker;
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected mergeRequestParams(
    params1: AxiosRequestConfig,
    params2?: AxiosRequestConfig,
  ): AxiosRequestConfig {
    const method = params1.method || (params2 && params2.method);

    return {
      ...this.instance.defaults,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...((method &&
          this.instance.defaults.headers[
            method.toLowerCase() as keyof HeadersDefaults
          ]) ||
          {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected stringifyFormItem(formItem: unknown) {
    if (typeof formItem === "object" && formItem !== null) {
      return JSON.stringify(formItem);
    } else {
      return `${formItem}`;
    }
  }

  protected createFormData(input: Record<string, unknown>): FormData {
    if (input instanceof FormData) {
      return input;
    }
    return Object.keys(input || {}).reduce((formData, key) => {
      const property = input[key];
      const propertyContent: any[] =
        property instanceof Array ? property : [property];

      for (const formItem of propertyContent) {
        const isFileType = formItem instanceof Blob || formItem instanceof File;
        formData.append(
          key,
          isFileType ? formItem : this.stringifyFormItem(formItem),
        );
      }

      return formData;
    }, new FormData());
  }

  public request = async <T = any, _E = any>({
    secure,
    path,
    type,
    query,
    format,
    body,
    ...params
  }: FullRequestParams): Promise<AxiosResponse<T>> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const responseFormat = format || this.format || undefined;

    if (
      type === ContentType.FormData &&
      body &&
      body !== null &&
      typeof body === "object"
    ) {
      body = this.createFormData(body as Record<string, unknown>);
    }

    if (
      type === ContentType.Text &&
      body &&
      body !== null &&
      typeof body !== "string"
    ) {
      body = JSON.stringify(body);
    }

    return this.instance.request({
      ...requestParams,
      headers: {
        ...(requestParams.headers || {}),
        ...(type ? { "Content-Type": type } : {}),
      },
      params: query,
      responseType: responseFormat,
      data: body,
      url: path,
    });
  };
}

/**
 * @title Reisetagebuch API Draft
 * @version 0.1.0-draft
 * @license MIT (https://opensource.org/licenses/MIT)
 * @baseUrl http://localhost/api
 *
 * This is a draft version of the Reisetagebuch API documentation. The API is still under development and may change in future releases. Use at your own risk!
 */
export class Api<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  account = {
    /**
     * @description Get account details
     *
     * @tags Account
     * @name GetAccount
     * @summary Get account
     * @request GET:/account
     * @secure
     */
    getAccount: (params: RequestParams = {}) =>
      this.request<
        {
          /**
           * Indicates if the user must verify their email address
           * @example true
           */
          mustVerifyEmail?: boolean;
          /**
           * Indicates if the user has connected their Traewelling account
           * @example false
           */
          traewellingConnected?: boolean;
        },
        void
      >({
        path: `/account`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Delete the authenticated account
     *
     * @tags Account
     * @name DeleteAccount
     * @summary Delete account
     * @request DELETE:/account
     * @secure
     */
    deleteAccount: (
      data: {
        /**
         * Current password of the account
         * @example "your-current-password"
         */
        password?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/account`,
        method: "DELETE",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description Update account details
     *
     * @tags Account
     * @name UpdateAccount
     * @summary Update account
     * @request PATCH:/account
     * @secure
     */
    updateAccount: (data: ProfileUpdateRequest, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/account`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description Disconnect Traewelling from account
     *
     * @tags Account
     * @name DisconnectTraewelling
     * @summary Disconnect Traewelling
     * @request DELETE:/account/socialite/traewelling
     * @secure
     */
    disconnectTraewelling: (params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/account/socialite/traewelling`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Update profile for authenticated user
     *
     * @tags Profile
     * @name UpdateProfile
     * @summary Update profile
     * @request PATCH:/account/profile
     * @secure
     */
    updateProfile: (data: UpdateProfileRequest, params: RequestParams = {}) =>
      this.request<UserDto, any>({
        path: `/account/profile`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Update avatar for authenticated user
     *
     * @tags Profile
     * @name UpdateAvatar
     * @summary Update avatar
     * @request POST:/account/profile/avatar
     * @secure
     */
    updateAvatar: (data: ImageUploadRequest, params: RequestParams = {}) =>
      this.request<UserDto, any>({
        path: `/account/profile/avatar`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * @description Delete avatar for authenticated user
     *
     * @tags Profile
     * @name DeleteAvatar
     * @summary Delete avatar
     * @request DELETE:/account/profile/avatar
     * @secure
     */
    deleteAvatar: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/account/profile/avatar`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Update header for authenticated user
     *
     * @tags Profile
     * @name UpdateHeader
     * @summary Update header
     * @request POST:/account/profile/header
     * @secure
     */
    updateHeader: (data: ImageUploadRequest, params: RequestParams = {}) =>
      this.request<UserDto, any>({
        path: `/account/profile/header`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * @description Delete header for authenticated user
     *
     * @tags Profile
     * @name DeleteHeader
     * @summary Delete header
     * @request DELETE:/account/profile/header
     * @secure
     */
    deleteHeader: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/account/profile/header`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Update user settings
     *
     * @tags Account
     * @name UpdateSettings
     * @summary Update settings
     * @request PATCH:/account/settings
     * @secure
     */
    updateSettings: (data: SettingsUpdateRequest, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/account/settings`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),
  };
  users = {
    /**
     * @description Return the remote (ActivityPub) actors that follow a user
     *
     * @tags Follows
     * @name GetUserActivityPubFollowers
     * @summary Get remote followers
     * @request GET:/users/{userId}/activitypub/followers
     * @secure
     */
    getUserActivityPubFollowers: (userId: string, params: RequestParams = {}) =>
      this.request<RemoteFollowerDto[], any>({
        path: `/users/${userId}/activitypub/followers`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Return the remote (ActivityPub) actors a user follows
     *
     * @tags Follows
     * @name GetUserActivityPubFollowing
     * @summary Get remote following
     * @request GET:/users/{userId}/activitypub/following
     * @secure
     */
    getUserActivityPubFollowing: (userId: string, params: RequestParams = {}) =>
      this.request<RemoteFollowDto[], any>({
        path: `/users/${userId}/activitypub/following`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Approve a pending ActivityPub follow request from a remote actor
     *
     * @tags Follows
     * @name ApproveActivityPubFollowRequest
     * @summary Approve remote follow request
     * @request PUT:/users/{userId}/activitypub/follow-requests/{requestId}
     * @secure
     */
    approveActivityPubFollowRequest: (
      userId: string,
      requestId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/users/${userId}/activitypub/follow-requests/${requestId}`,
        method: "PUT",
        secure: true,
        ...params,
      }),

    /**
     * @description Reject a pending ActivityPub follow request from a remote actor
     *
     * @tags Follows
     * @name RejectActivityPubFollowRequest
     * @summary Reject remote follow request
     * @request DELETE:/users/{userId}/activitypub/follow-requests/{requestId}
     * @secure
     */
    rejectActivityPubFollowRequest: (
      userId: string,
      requestId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/users/${userId}/activitypub/follow-requests/${requestId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Return the users, that follow a user
     *
     * @tags Follows
     * @name GetFollowers
     * @summary Get followers data
     * @request GET:/users/{userId}/followers
     * @secure
     */
    getFollowers: (userId: string, params: RequestParams = {}) =>
      this.request<UserDto[], any>({
        path: `/users/${userId}/followers`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Return the users, that a user follows
     *
     * @tags Follows
     * @name GetFollowings
     * @summary Get followings data
     * @request GET:/users/{userId}/followings
     * @secure
     */
    getFollowings: (userId: string, params: RequestParams = {}) =>
      this.request<UserDto[], any>({
        path: `/users/${userId}/followings`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Create a follow relationship between two users
     *
     * @tags Follows
     * @name CreateFollow
     * @summary Create follow relationship
     * @request POST:/users/{userId}/followers/{targetId}
     * @secure
     */
    createFollow: (
      userId: string,
      targetId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/users/${userId}/followers/${targetId}`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * @description Delete a follow relationship between two users
     *
     * @tags Follows
     * @name DeleteFollow
     * @summary Delete follow relationship
     * @request DELETE:/users/{userId}/followers/{targetId}
     * @secure
     */
    deleteFollow: (
      userId: string,
      targetId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/users/${userId}/followers/${targetId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Approve a follow request between two users
     *
     * @tags Follows
     * @name ApproveFollowRequest
     * @summary Approve follow request
     * @request PUT:/users/{userId}/follow-requests/{targetId}
     * @secure
     */
    approveFollowRequest: (
      userId: string,
      targetId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/users/${userId}/follow-requests/${targetId}`,
        method: "PUT",
        secure: true,
        ...params,
      }),

    /**
     * @description Create a follow request between two users
     *
     * @tags Follows
     * @name CreateFollowRequest
     * @summary Create follow request
     * @request POST:/users/{userId}/follow-requests/{targetId}
     * @secure
     */
    createFollowRequest: (
      userId: string,
      targetId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/users/${userId}/follow-requests/${targetId}`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * @description Delete a follow request between two users
     *
     * @tags Follows
     * @name DeleteFollowRequest
     * @summary Delete follow relationship
     * @request DELETE:/users/{userId}/follow-requests/{targetId}
     * @secure
     */
    deleteFollowRequest: (
      userId: string,
      targetId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/users/${userId}/follow-requests/${targetId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Returns paginated posts for a specific user
     *
     * @tags Posts
     * @name PostsForUser
     * @summary Get posts for a specific user
     * @request GET:/users/{userId}/posts
     * @secure
     */
    postsForUser: (
      userId: string,
      query?: {
        /** Pagination cursor */
        cursor?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<PostPaginationDto, void>({
        path: `/users/${userId}/posts`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Return GeoJSON map data for a user
     *
     * @tags Profile
     * @name GetProfileMapData
     * @summary Profile map data
     * @request GET:/users/{userId}/map-data
     * @secure
     */
    getProfileMapData: (userId: string, params: RequestParams = {}) =>
      this.request<object, any>({
        path: `/users/${userId}/map-data`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Search local users by username or display name (case-insensitive, partial match, public endpoint)
     *
     * @tags Profile
     * @name SearchUsers
     * @summary Search users
     * @request GET:/users/search
     * @secure
     */
    searchUsers: (
      query: {
        q: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<UserDto[], any>({
        path: `/users/search`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),
  };
  activitypub = {
    /**
     * No description
     *
     * @tags ActivityPub
     * @name LikeApPost
     * @summary Like an ActivityPub post
     * @request POST:/activitypub/posts/{postId}/likes
     * @secure
     */
    likeApPost: (postId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/activitypub/posts/${postId}/likes`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags ActivityPub
     * @name UnlikeApPost
     * @summary Unlike an ActivityPub post
     * @request DELETE:/activitypub/posts/{postId}/likes
     * @secure
     */
    unlikeApPost: (postId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/activitypub/posts/${postId}/likes`,
        method: "DELETE",
        secure: true,
        ...params,
      }),
  };
  admin = {
    /**
     * @description Global statistics of this instance. Requires admin privileges.
     *
     * @tags Admin
     * @name GetAdminStatistics
     * @summary Get instance statistics
     * @request GET:/admin/statistics
     * @secure
     */
    getAdminStatistics: (params: RequestParams = {}) =>
      this.request<AdminStatisticsDto, void>({
        path: `/admin/statistics`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),
  };
  app = {
    /**
     * No description
     *
     * @tags App Configuration
     * @name GetAppConfiguration
     * @summary Get application configuration
     * @request GET:/app/configuration
     */
    getAppConfiguration: (params: RequestParams = {}) =>
      this.request<AppConfigurationDto, any>({
        path: `/app/configuration`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags App
     * @name GetImprint
     * @summary Get the instance imprint
     * @request GET:/app/imprint
     */
    getImprint: (params: RequestParams = {}) =>
      this.request<ImprintDto, any>({
        path: `/app/imprint`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * @description Update the instance imprint. Requires admin privileges.
     *
     * @tags App
     * @name UpdateImprint
     * @summary Update the instance imprint
     * @request PATCH:/app/imprint
     * @secure
     */
    updateImprint: (data: ImprintUpdateRequest, params: RequestParams = {}) =>
      this.request<ImprintDto, void>({
        path: `/app/imprint`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags App
     * @name GetPrivacyPolicy
     * @summary Get the privacy policy currently in effect
     * @request GET:/app/privacy-policy
     */
    getPrivacyPolicy: (params: RequestParams = {}) =>
      this.request<PrivacyPolicyDto, void>({
        path: `/app/privacy-policy`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * @description Publish a new privacy policy version. Requires admin privileges.
     *
     * @tags App
     * @name CreatePrivacyPolicy
     * @summary Publish a new privacy policy version
     * @request POST:/app/privacy-policy
     * @secure
     */
    createPrivacyPolicy: (
      data: PrivacyPolicyStoreRequest,
      params: RequestParams = {},
    ) =>
      this.request<PrivacyPolicyDto, void>({
        path: `/app/privacy-policy`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags App
     * @name GetUpcomingPrivacyPolicy
     * @summary Get the next privacy policy version, if one has been published for the future
     * @request GET:/app/privacy-policy/upcoming
     */
    getUpcomingPrivacyPolicy: (params: RequestParams = {}) =>
      this.request<PrivacyPolicyDto, void>({
        path: `/app/privacy-policy/upcoming`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * @description Accept the current or upcoming privacy policy version on behalf of the authenticated user
     *
     * @tags App
     * @name AcceptPrivacyPolicy
     * @summary Accept a privacy policy version
     * @request POST:/app/privacy-policy/{privacyPolicy}/accept
     * @secure
     */
    acceptPrivacyPolicy: (privacyPolicy: string, params: RequestParams = {}) =>
      this.request<PrivacyPolicyDto, void>({
        path: `/app/privacy-policy/${privacyPolicy}/accept`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),
  };
  auth = {
    /**
     * @description Get the currently authenticated user
     *
     * @tags Authentication
     * @name GetAuthenticatedUser
     * @summary Get authenticated user
     * @request GET:/auth/user
     * @secure
     */
    getAuthenticatedUser: (params: RequestParams = {}) =>
      this.request<AuthenticatedUserDto, any>({
        path: `/auth/user`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Logout the authenticated user by revoking their access token
     *
     * @tags Authentication
     * @name Logout
     * @summary User logout
     * @request POST:/auth/logout
     * @secure
     */
    logout: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/auth/logout`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * @description Send a password reset link to the user's email address
     *
     * @tags Authentication
     * @name ForgotPassword
     * @summary Forgot password
     * @request POST:/auth/forgot-password
     */
    forgotPassword: (
      data: {
        /**
         * @format email
         * @example "mail@example.com"
         */
        email: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/auth/forgot-password`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description Reset the user's password using the provided token and new password
     *
     * @tags Authentication
     * @name ResetPassword
     * @summary Reset password
     * @request POST:/auth/reset-password
     */
    resetPassword: (
      data: {
        /** @example "RESET_TOKEN_123" */
        token: string;
        /**
         * @format email
         * @example "mail@example.com"
         */
        email: string;
        /**
         * @format password
         * @example "new_secret"
         */
        password: string;
        /**
         * @format password
         * @example "new_secret"
         */
        password_confirmation: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/auth/reset-password`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description Update the authenticated user's password by providing the current password and a new password
     *
     * @tags Authentication
     * @name UpdatePassword
     * @summary Update password
     * @request PUT:/auth/password
     * @secure
     */
    updatePassword: (
      data: {
        /**
         * @format password
         * @example "current_secret"
         */
        current_password: string;
        /**
         * @format password
         * @example "new_secret"
         */
        password: string;
        /**
         * @format password
         * @example "new_secret"
         */
        password_confirmation: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/auth/password`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description Verify the user's email address using the provided verification link parameters
     *
     * @tags Authentication
     * @name VerifyEmail
     * @summary Verify email
     * @request POST:/auth/email/verify/{id}/{hash}
     * @secure
     */
    verifyEmail: (id: string, hash: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/auth/email/verify/${id}/${hash}`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * @description Resend the email verification link to the authenticated user if their email address is not yet verified
     *
     * @tags Authentication
     * @name ResendVerificationEmail
     * @summary Resend email verification
     * @request POST:/auth/email/resend
     * @secure
     */
    resendVerificationEmail: (params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/auth/email/resend`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * @description Validate an invite code and return information about the invite if it is valid
     *
     * @tags Authentication
     * @name ValidateInvite
     * @summary Validate invite code
     * @request GET:/auth/invite/{code}
     */
    validateInvite: (code: string, params: RequestParams = {}) =>
      this.request<
        {
          /** Indicates whether the invite code is valid */
          valid?: boolean;
          /** The name of the user who created the invite, or null if the inviter user no longer exists */
          invitedBy?: string | null;
        },
        any
      >({
        path: `/auth/invite/${code}`,
        method: "GET",
        format: "json",
        ...params,
      }),
  };
  statistics = {
    /**
     * @description Return the ISO A2 codes of countries a user has visited or merely travelled through
     *
     * @tags Statistics
     * @name GetCountriesForUser
     * @summary User country insights
     * @request GET:/statistics/countries
     * @secure
     */
    getCountriesForUser: (params: RequestParams = {}) =>
      this.request<CountriesDto, any>({
        path: `/statistics/countries`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Return the H3 cells the user has visited, grouped to the given resolution, for a scratch-off map
     *
     * @tags Statistics
     * @name GetH3CellsForUser
     * @summary User visited H3 cells
     * @request GET:/statistics/h3-cells
     * @secure
     */
    getH3CellsForUser: (
      query?: {
        /**
         * Resolution (0-10) to group the visited cells to
         * @default 10
         */
        resolution?: number;
        /**
         * Only return cells inside these H3 cells (hex), e.g. the ones covering the map viewport
         * @maxItems 500
         */
        within?: string[];
      },
      params: RequestParams = {},
    ) =>
      this.request<H3CellsDto, any>({
        path: `/statistics/h3-cells`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Return the region the user has visited most, to center the scratch-off map on
     *
     * @tags Statistics
     * @name GetH3FocusForUser
     * @summary User scratch-off map focus
     * @request GET:/statistics/h3-cells/focus
     * @secure
     */
    getH3FocusForUser: (params: RequestParams = {}) =>
      this.request<H3FocusDto, any>({
        path: `/statistics/h3-cells/focus`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),
  };
  invites = {
    /**
     * @description List invite codes for the authenticated user
     *
     * @tags Invites
     * @name ListInvites
     * @summary List invites
     * @request GET:/invites
     * @secure
     */
    listInvites: (params: RequestParams = {}) =>
      this.request<InviteDto[], void>({
        path: `/invites`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Create a new invite code
     *
     * @tags Invites
     * @name CreateInvite
     * @summary Create invite
     * @request POST:/invites
     * @secure
     */
    createInvite: (data: StoreInviteCodeRequest, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/invites`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description Delete an invite code
     *
     * @tags Invites
     * @name DeleteInvite
     * @summary Delete invite
     * @request DELETE:/invites/{inviteCode}
     * @secure
     */
    deleteInvite: (inviteCode: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/invites/${inviteCode}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),
  };
  posts = {
    /**
     * @description Get users who liked a post
     *
     * @tags Posts
     * @name GetPostLikes
     * @summary Get post likes
     * @request GET:/posts/{postId}/likes
     * @secure
     */
    getPostLikes: (postId: string, params: RequestParams = {}) =>
      this.request<UserDto[], void>({
        path: `/posts/${postId}/likes`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Like a post
     *
     * @tags Posts
     * @name LikePost
     * @summary Like post
     * @request POST:/posts/{postId}/likes
     * @secure
     */
    likePost: (postId: string, params: RequestParams = {}) =>
      this.request<LikeResponseDto, void>({
        path: `/posts/${postId}/likes`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Remove like from a post
     *
     * @tags Posts
     * @name UnlikePost
     * @summary Unlike post
     * @request DELETE:/posts/{postId}/likes
     * @secure
     */
    unlikePost: (postId: string, params: RequestParams = {}) =>
      this.request<LikeResponseDto, void>({
        path: `/posts/${postId}/likes`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns post data
     *
     * @tags Posts
     * @name ShowPost
     * @summary Get post by ID
     * @request GET:/posts/{id}
     * @secure
     */
    showPost: (id: string, params: RequestParams = {}) =>
      this.request<BasePost | TransportPost | LocationPost, void>({
        path: `/posts/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Delete a post by id
     *
     * @tags Posts
     * @name DeletePost
     * @summary Delete post
     * @request DELETE:/posts/{id}
     * @secure
     */
    deletePost: (id: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/posts/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Update a post (text, transport or location)
     *
     * @tags Posts
     * @name UpdatePost
     * @summary Update post
     * @request PATCH:/posts/{id}
     * @secure
     */
    updatePost: (
      id: string,
      data: BasePostRequest | LocationPostRequest | TransportPostRequest,
      params: RequestParams = {},
    ) =>
      this.request<BasePost | TransportPost | LocationPost, void>({
        path: `/posts/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns filtered posts
     *
     * @tags Posts
     * @name FilterPosts
     * @summary Filter posts
     * @request GET:/posts
     * @secure
     */
    filterPosts: (
      query?: {
        /** Pagination cursor */
        cursor?: string;
        /**
         * Filter posts from this date (YYYY-MM-DD)
         * @format date
         */
        dateFrom?: string;
        /**
         * Filter posts to this date (YYYY-MM-DD)
         * @format date
         */
        dateTo?: string;
        /** Filter by visibility (e.g., PUBLIC, PRIVATE) */
        visibility?: Visibility[];
        /** Filter by travel reason (e.g., WORK, LEISURE) */
        travelReason?: TravelReason[];
        /** Filter by tags */
        tags?: string[];
      },
      params: RequestParams = {},
    ) =>
      this.request<FilteredPostPaginationDto, void>({
        path: `/posts`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Mass edit multiple posts
     *
     * @tags Posts
     * @name MassEditPosts
     * @summary Mass edit posts
     * @request POST:/posts/mass-edit
     * @secure
     */
    massEditPosts: (data: any, params: RequestParams = {}) =>
      this.request<string[], void>({
        path: `/posts/mass-edit`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Create a transport post
     *
     * @tags Posts
     * @name StoreTransportPost
     * @summary Create transport post
     * @request POST:/posts/transport
     * @secure
     */
    storeTransportPost: (
      data: TransportPostRequest,
      params: RequestParams = {},
    ) =>
      this.request<TransportPost, void>({
        path: `/posts/transport`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Create a text post
     *
     * @tags Posts
     * @name StoreTextPost
     * @summary Create text post
     * @request POST:/posts/text
     * @secure
     */
    storeTextPost: (data: BasePostRequest, params: RequestParams = {}) =>
      this.request<BasePost, void>({
        path: `/posts/text`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Create a location post
     *
     * @tags Posts
     * @name StoreLocationPost
     * @summary Create location post
     * @request POST:/posts/location
     * @secure
     */
    storeLocationPost: (
      data: LocationPostRequest,
      params: RequestParams = {},
    ) =>
      this.request<LocationPost, void>({
        path: `/posts/location`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Get the authenticated user's currently active transport post (a journey currently in progress). Returns null if the user has no active transport post.
     *
     * @tags Posts, TransportPosts
     * @name GetActiveTransportPost
     * @summary Get active transport post
     * @request GET:/posts/transport/active
     * @secure
     */
    getActiveTransportPost: (params: RequestParams = {}) =>
      this.request<TransportPost, any>({
        path: `/posts/transport/active`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get all stopovers of a transport post journey, from origin to destination, in sequence order, including any user-logged actual arrival/departure times
     *
     * @tags Posts, TransportPosts
     * @name GetStopoversForTransportPost
     * @summary Get transport post stopovers
     * @request GET:/posts/{id}/transport/stopovers
     * @secure
     */
    getStopoversForTransportPost: (id: string, params: RequestParams = {}) =>
      this.request<TransportPostStopoverDto[], void>({
        path: `/posts/${id}/transport/stopovers`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Log the actual arrival time at a stopover for the given transport post
     *
     * @tags Posts, TransportPosts
     * @name LogStopoverArrival
     * @summary Log stopover arrival
     * @request POST:/posts/{id}/transport/stopovers/{stopId}/arrival
     * @secure
     */
    logStopoverArrival: (
      id: string,
      stopId: string,
      data: StopoverLogRequest,
      params: RequestParams = {},
    ) =>
      this.request<TransportPostStopoverDto[], void>({
        path: `/posts/${id}/transport/stopovers/${stopId}/arrival`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Clear a previously logged actual arrival time at a stopover for the given transport post
     *
     * @tags Posts, TransportPosts
     * @name ClearStopoverArrival
     * @summary Clear stopover arrival
     * @request DELETE:/posts/{id}/transport/stopovers/{stopId}/arrival
     * @secure
     */
    clearStopoverArrival: (
      id: string,
      stopId: string,
      params: RequestParams = {},
    ) =>
      this.request<TransportPostStopoverDto[], void>({
        path: `/posts/${id}/transport/stopovers/${stopId}/arrival`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Log the actual departure time from a stopover for the given transport post
     *
     * @tags Posts, TransportPosts
     * @name LogStopoverDeparture
     * @summary Log stopover departure
     * @request POST:/posts/{id}/transport/stopovers/{stopId}/departure
     * @secure
     */
    logStopoverDeparture: (
      id: string,
      stopId: string,
      data: StopoverLogRequest,
      params: RequestParams = {},
    ) =>
      this.request<TransportPostStopoverDto[], void>({
        path: `/posts/${id}/transport/stopovers/${stopId}/departure`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Clear a previously logged actual departure time from a stopover for the given transport post
     *
     * @tags Posts, TransportPosts
     * @name ClearStopoverDeparture
     * @summary Clear stopover departure
     * @request DELETE:/posts/{id}/transport/stopovers/{stopId}/departure
     * @secure
     */
    clearStopoverDeparture: (
      id: string,
      stopId: string,
      params: RequestParams = {},
    ) =>
      this.request<TransportPostStopoverDto[], void>({
        path: `/posts/${id}/transport/stopovers/${stopId}/departure`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Update transport-specific fields of a post
     *
     * @tags Posts, TransportPosts
     * @name UpdateTransportPostExit
     * @summary Update transport post
     * @request PUT:/posts/{id}/transport/exit
     * @secure
     */
    updateTransportPostExit: (
      id: string,
      data: TransportPostExitUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<TransportPost, void>({
        path: `/posts/${id}/transport/exit`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Upload a GPX or GeoJSON track file for a transport post
     *
     * @tags Posts, TransportPosts
     * @name UploadTransportTrack
     * @summary Upload transport track
     * @request POST:/posts/{id}/transport/track
     * @secure
     */
    uploadTransportTrack: (
      id: string,
      data: TransportTrackUploadRequest,
      params: RequestParams = {},
    ) =>
      this.request<TransportPost, void>({
        path: `/posts/${id}/transport/track`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * @description Remove the uploaded track from a transport post
     *
     * @tags Posts, TransportPosts
     * @name DeleteTransportTrack
     * @summary Delete transport track
     * @request DELETE:/posts/{id}/transport/track
     * @secure
     */
    deleteTransportTrack: (id: string, params: RequestParams = {}) =>
      this.request<TransportPost, void>({
        path: `/posts/${id}/transport/track`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Retry a failed Traewelling crosspost. Dispatches an edit job if a Traewelling ID already exists, otherwise dispatches a new check-in job. Deletes the failure notification.
     *
     * @tags Posts
     * @name RetryTraewellingCrosspost
     * @summary Retry Traewelling crosspost
     * @request POST:/posts/{id}/traewelling/retry
     * @secure
     */
    retryTraewellingCrosspost: (id: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/posts/${id}/traewelling/retry`,
        method: "POST",
        secure: true,
        ...params,
      }),
  };
  locations = {
    /**
     * @description Return location history for the authenticated user for a given day
     *
     * @tags Location
     * @name LocationHistory
     * @summary Location history
     * @request GET:/locations/history
     * @secure
     */
    locationHistory: (
      query?: {
        /** @format date */
        when?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<LocationHistoryDto, any>({
        path: `/locations/history`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Store the current location in user history if allowed by user preferences
     *
     * @tags Location
     * @name CreateHistoryLocation
     * @summary Store location for history
     * @request POST:/locations/history
     * @secure
     */
    createHistoryLocation: (
      query: {
        /** @format float */
        latitude: number;
        /** @format float */
        longitude: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/locations/history`,
        method: "POST",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * @description Search for locations near a point or by query
     *
     * @tags Location
     * @name SearchLocations
     * @summary Search locations
     * @request GET:/locations/nearby
     * @secure
     */
    searchLocations: (
      query: {
        /** @format float */
        latitude: number;
        /** @format float */
        longitude: number;
        query?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<LocationDto[], any>({
        path: `/locations/nearby`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Return departures for a given point or station identifier
     *
     * @tags Location
     * @name Departures
     * @summary Departures
     * @request GET:/locations/departures
     * @secure
     */
    departures: (
      query?: {
        /** @format float */
        latitude?: number;
        /** @format float */
        longitude?: number;
        identifier?: string;
        /** @format date-time */
        when?: string;
        modes?: TransportMode[];
      },
      params: RequestParams = {},
    ) =>
      this.request<DeparturesResponseDto, any>({
        path: `/locations/departures`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Return stopovers for a given trip start
     *
     * @tags Location
     * @name Stopovers
     * @summary Stopovers
     * @request GET:/locations/stopovers
     * @secure
     */
    stopovers: (
      query: {
        tripId: string;
        startId: string;
        startTime: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<StopoversResponseDto, any>({
        path: `/locations/stopovers`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),
  };
  location = {
    /**
     * @description Prefetch location data and optionally store user history
     *
     * @tags Location
     * @name PrefetchLocation
     * @summary Prefetch location
     * @request GET:/location/prefetch
     * @secure
     */
    prefetchLocation: (
      query: {
        /** @format float */
        latitude: number;
        /** @format float */
        longitude: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/location/prefetch`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * @description Return a recent location matching the requested coordinates
     *
     * @tags Location
     * @name GetRecentRequestLocation
     * @summary Get recent request location
     * @request GET:/location/request-location
     * @secure
     */
    getRecentRequestLocation: (
      query: {
        /** @format float */
        latitude: number;
        /** @format float */
        longitude: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<RequestLocationDto, any>({
        path: `/location/request-location`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),
  };
  geocode = {
    /**
     * @description Geocode a query using configured providers
     *
     * @tags Location
     * @name Geocode
     * @summary Geocode
     * @request GET:/geocode
     * @secure
     */
    geocode: (
      query: {
        query: string;
        provider?: string;
        /** @format float */
        latitude?: number;
        /** @format float */
        longitude?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<GeocodeResponseEntry[], any>({
        path: `/geocode`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),
  };
  map = {
    /**
     * @description Get a LineString geometry between two locations
     *
     * @tags Map
     * @name GetLineStringBetween
     * @summary Get linestring
     * @request GET:/map/linestring
     */
    getLineStringBetween: (
      query: {
        from: string;
        to: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<object, any>({
        path: `/map/linestring`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * @description Get stop points between two locations as MultiPoint geometry
     *
     * @tags Map
     * @name GetStopsBetween
     * @summary Get stopovers
     * @request GET:/map/stopovers
     */
    getStopsBetween: (
      query: {
        from: string;
        to: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<object, any>({
        path: `/map/stopovers`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),
  };
  notifications = {
    /**
     * @description List notifications for authenticated user
     *
     * @tags Notifications
     * @name ListNotifications
     * @summary List notifications
     * @request GET:/notifications/list
     * @secure
     */
    listNotifications: (params: RequestParams = {}) =>
      this.request<NotificationWrapper[], any>({
        path: `/notifications/list`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get unread notifications count
     *
     * @tags Notifications
     * @name UnreadNotificationCount
     * @summary Unread count
     * @request GET:/notifications/unread-count
     * @secure
     */
    unreadNotificationCount: (params: RequestParams = {}) =>
      this.request<
        {
          /** Number of unread notifications */
          count: number;
        },
        any
      >({
        path: `/notifications/unread-count`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Mark a notification as read
     *
     * @tags Notifications
     * @name MarkNotificationAsRead
     * @summary Mark as read
     * @request POST:/notifications/{id}/read
     * @secure
     */
    markNotificationAsRead: (id: string, params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/notifications/${id}/read`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * @description Mark all notifications as read
     *
     * @tags Notifications
     * @name MarkAllNotificationsAsRead
     * @summary Mark all as read
     * @request POST:/notifications/read-all
     * @secure
     */
    markAllNotificationsAsRead: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/notifications/read-all`,
        method: "POST",
        secure: true,
        ...params,
      }),
  };
  timeline = {
    /**
     * @description Returns paginated posts for the authenticated user timeline
     *
     * @tags Posts
     * @name Timeline
     * @summary Get timeline posts
     * @request GET:/timeline
     * @secure
     */
    timeline: (
      query?: {
        /** Pagination cursor */
        cursor?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<PostPaginationDto, void>({
        path: `/timeline`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns paginated posts for the authenticated user / global public timeline
     *
     * @tags Posts
     * @name GetGlobalTimeline
     * @summary Get timeline posts
     * @request GET:/timeline/global
     * @secure
     */
    getGlobalTimeline: (
      query?: {
        /** Pagination cursor */
        cursor?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<PostPaginationDto, void>({
        path: `/timeline/global`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),
  };
  socialite = {
    /**
     * No description
     *
     * @tags Socialite
     * @name ConnectTraewelling
     * @summary Redirects the user to Traewelling for OAuth authentication
     * @request GET:/socialite/traewelling/connect
     * @secure
     */
    connectTraewelling: (params: RequestParams = {}) =>
      this.request<
        {
          /** The URL to redirect the user to for Traewelling authentication */
          url: string;
        },
        void
      >({
        path: `/socialite/traewelling/connect`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Socialite
     * @name HandleTraewellingCallback
     * @summary Handles the callback from Traewelling after OAuth authentication
     * @request GET:/socialite/traewelling/callback
     * @secure
     */
    handleTraewellingCallback: (
      query: {
        /** The authorization code returned by Traewelling after successful authentication */
        code: string;
        /** The state parameter to prevent CSRF attacks (optional) */
        state?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/socialite/traewelling/callback`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),
  };
  trips = {
    /**
     * @description Create a new trip
     *
     * @tags Trips
     * @name StoreTrip
     * @summary Store trip
     * @request POST:/trips
     * @secure
     */
    storeTrip: (data: StoreTripRequest, params: RequestParams = {}) =>
      this.request<TripCreationResponseDto, void>({
        path: `/trips`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),
  };
  profile = {
    /**
     * @description Return profile data for a user
     *
     * @tags Profile
     * @name GetProfile
     * @summary Get profile
     * @request GET:/profile/{username}
     * @secure
     */
    getProfile: (username: string, params: RequestParams = {}) =>
      this.request<UserDto, any>({
        path: `/profile/${username}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),
  };
}
