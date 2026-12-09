export interface RegisterItem {
  /** Shipment tracking number (5-50 consecutive letters, digits, or hyphens). */
  number: string;
  /** Third-party translation language code (8 supported languages in v2.0-v2.2: en, ja, fr, da, th, de, es, zh-hans). */
  lang?: string;
  /** Recipient email address for status change notifications (up to 250 characters). */
  email?: string;
  /** Carrier-required additional tracking parameter (e.g. postal code, phone last 4 digits, FR-1000AA for PostNL, or 1-1000000 for multi-channel carriers). */
  param?: string;
  /** Merchant order number (5-50 characters). */
  order_no?: string;
  /** Order placed timestamp (e.g. 2023/1/1). */
  order_time?: string;
  /** Optional 17TRACK numeric carrier code. Auto-detected if omitted. */
  carrier?: number;
  /** Optional last-mile destination carrier code (UPU postal numbers only). */
  final_carrier?: number;
  /** Enable automatic carrier detection (true by default). */
  auto_detection?: boolean;
  /** Custom tag for notes or order correlation (up to 100 characters). */
  tag?: string;
  /** Custom shipment remark (up to 1,000 characters). */
  remark?: string;
}

export interface RegisterResponse {
  /** 0 indicates request succeeded. */
  code: number;
  data: RegisterResponseData;
}

export interface RegisterResponseData {
  /** Tracking numbers successfully accepted for registration. */
  accepted?: AcceptedItem[];
  /** Tracking numbers rejected with per-item error codes. */
  rejected?: RejectedItem[];
}

export interface AcceptedItem {
  /** Carrier identification origin: 1 = accurately detected or corrected by 17TRACK, 2 = user-supplied valid carrier code, 3 = auto-detected best guess. */
  origin?: number;
  /** Registered tracking number. */
  number?: string;
  /** Confirmed 17TRACK numeric carrier code. */
  carrier?: number;
  /** Custom tag attached during registration. */
  tag?: string;
  /** Recipient email for status change notifications. */
  email?: string | null;
  /** Translating language code assigned to the shipment. */
  lang?: string | null;
}

export interface RejectedItem {
  /** Tracking number that failed processing. */
  number?: string;
  /** Numeric carrier code. */
  carrier?: number;
  error?: ErrorDetail;
}

export interface ErrorDetail {
  /** 17TRACK negative error code. */
  code: number;
  /** Human-readable error explanation. */
  message: string;
}

export interface TrackNumberRef {
  /** Registered tracking number (5-50 consecutive letters, digits, or hyphens). */
  number: string;
  /** Optional 17TRACK numeric carrier code. If omitted and multiple carriers are registered under the same number, all matching records are processed. */
  carrier?: number;
}

export interface TrackInfoResponse {
  /** 0 indicates request succeeded. */
  code: number;
  data: TrackInfoResponseData;
}

export interface TrackInfoResponseData {
  /** Tracking details for successfully processed numbers. */
  accepted?: TrackInfoDetail[];
  /** Tracking numbers rejected with per-item error details. */
  rejected?: RejectedItem[];
}

export interface TrackInfoDetail {
  /** Tracking number. */
  number?: string;
  /** 17TRACK numeric carrier code. */
  carrier?: number;
  /** Additional tracking parameter required by specific carriers. */
  param?: string | null;
  /** Custom tag attached to the shipment. */
  tag?: string | null;
  /** Normalized shipment tracking payload. */
  track_info?: TrackInfoDetailTrackInfo;
}

/** Normalized shipment tracking payload. */
export interface TrackInfoDetailTrackInfo {
  shipping_info?: ShippingInfo;
  latest_status?: LatestStatus;
  latest_event?: TrackEvent;
  time_metrics?: TimeMetrics;
  /** Ordered set of 9 shipping lifecycle milestones. */
  milestone?: MilestoneItem[];
  misc_info?: MiscInfo;
  /** Carrier-level tracking records and event histories. */
  tracking?: TrackInfoDetailTrackInfoTracking;
}

/** Origin and destination location details. */
export interface ShippingInfo {
  shipper_address?: AddressInfo;
  recipient_address?: AddressInfo;
}

export interface AddressInfo {
  /** Country or region code in uppercase ISO 3166-1 alpha-2 format. */
  country?: string | null;
  /** State or province. */
  state?: string | null;
  /** City name. */
  city?: string | null;
  /** Street address. */
  street?: string | null;
  /** Postal or ZIP code. */
  postal_code?: string | null;
  coordinates?: GeoCoordinates;
}

export interface GeoCoordinates {
  /** Longitude coordinate. */
  longitude?: string | null;
  /** Latitude coordinate. */
  latitude?: string | null;
}

/** Latest standardized package status and sub-status. */
export interface LatestStatus {
  /** Standardized main package status (9 enum values). */
  status?: LatestStatusStatus;
  /** Granular package sub-status explaining the current main status. */
  sub_status?: LatestStatusSubStatus;
  /** Optional human-readable status description. */
  sub_status_descr?: string | null;
}

/** Standardized main package status (9 enum values). */
export type LatestStatusStatus = "NotFound" | "InfoReceived" | "InTransit" | "Expired" | "AvailableForPickup" | "OutForDelivery" | "DeliveryFailure" | "Delivered" | "Exception";

/** Granular package sub-status explaining the current main status. */
export type LatestStatusSubStatus = "NotFound_Other" | "NotFound_InvalidCode" | "InfoReceived" | "InTransit_PickedUp" | "InTransit_Other" | "InTransit_Departure" | "InTransit_Arrival" | "InTransit_CustomsProcessing" | "InTransit_CustomsReleased" | "InTransit_CustomsRequiringInformation" | "Expired_Other" | "AvailableForPickup_Other" | "OutForDelivery_Other" | "DeliveryFailure_Other" | "DeliveryFailure_NoBody" | "DeliveryFailure_Security" | "DeliveryFailure_Rejected" | "DeliveryFailure_InvalidAddress" | "Delivered_Other" | "Exception_Other" | "Exception_Returning" | "Exception_Returned" | "Exception_NoBody" | "Exception_Security" | "Exception_Damage" | "Exception_Rejected" | "Exception_Delayed" | "Exception_Lost" | "Exception_Destroyed" | "Exception_Cancel";

/** Single carrier tracking event. */
export interface TrackEvent {
  /** Event timestamp in ISO-8601 format with carrier local timezone (falls back to raw time if unparseable). */
  time_iso?: string | null;
  /** Event timestamp converted to UTC (ISO-8601). */
  time_utc?: string | null;
  time_raw?: TimeRaw;
  /** Original carrier event description. */
  description?: string | null;
  description_translation?: DescriptionTranslation;
  /** Event location text. */
  location?: string | null;
  /** Milestone stage mapped to this event. */
  stage?: string | null;
  /** Standardized sub-status associated with this event. */
  sub_status?: string | null;
  address?: AddressInfo;
}

/** Original un-normalized date, time, and timezone provided by the carrier. */
export interface TimeRaw {
  /** Date string in YYYY-MM-DD format. */
  date?: string | null;
  /** Time string in HH:MM:SS format. */
  time?: string | null;
  /** Timezone offset (null if not supplied by carrier; if null while time_iso is valid, 17TRACK inferred the timezone). */
  timezone?: string | null;
}

/** Translated event description node. */
export interface DescriptionTranslation {
  /** Translation language code. */
  lang?: string | null;
  /** Translated event description text. */
  description?: string | null;
}

/** Transit timeliness metrics and estimated delivery window. */
export interface TimeMetrics {
  /** Days elapsed from first event to delivery (or current date if undelivered). */
  days_after_order?: number | null;
  /** Transit duration in days calculated from pickup or first post-InfoReceived event. */
  days_of_transit?: number | null;
  /** Total transit days for delivered shipments (0 for non-delivered shipments). */
  days_of_transit_done?: number | null;
  /** Days elapsed since the latest event (0 for delivered, returned, or not-found packages). */
  days_after_last_update?: number | null;
  estimated_delivery_date?: EstimatedDeliveryDate;
}

/** Estimated delivery date window. */
export interface EstimatedDeliveryDate {
  /** Provider of the estimated delivery range: Official (carrier-provided), 17TRACK (predicted by 17TRACK), or null. */
  source?: string | null;
  /** Earliest estimated delivery timestamp (ISO-8601). */
  from?: string | null;
  /** Latest estimated delivery timestamp (ISO-8601). */
  to?: string | null;
}

/** Key shipping lifecycle milestone node. */
export interface MilestoneItem {
  /** Milestone stage name (InfoReceived, PickedUp, Departure, Arrival, AvailableForPickup, OutForDelivery, Delivered, Returning, Returned). */
  key_stage?: MilestoneItemKeyStage;
  /** Stage timestamp in ISO-8601 local timezone format (null if not yet reached). */
  time_iso?: string | null;
  /** Stage timestamp in UTC format (null if not yet reached). */
  time_utc?: string | null;
  time_raw?: TimeRaw;
}

/** Milestone stage name (InfoReceived, PickedUp, Departure, Arrival, AvailableForPickup, OutForDelivery, Delivered, Returning, Returned). */
export type MilestoneItemKeyStage = "InfoReceived" | "PickedUp" | "Departure" | "Arrival" | "AvailableForPickup" | "OutForDelivery" | "Delivered" | "Returning" | "Returned";

/** Supplementary physical parcel metadata and last-mile carrier references. */
export interface MiscInfo {
  /** Package risk factor score. */
  risk_factor?: number;
  /** Carrier service level or product name. */
  service_type?: string | null;
  /** Original weight string reported by the carrier. */
  weight_raw?: string | null;
  /** Weight normalized to kilograms. */
  weight_kg?: string | null;
  /** Total parcel piece count. */
  pieces?: string | null;
  /** Package dimensions (length x width x height, typically in cm). */
  dimensions?: string | null;
  /** Customer account or consignment identifier. */
  customer_number?: string | null;
  /** Carrier reference number. */
  reference_number?: string | null;
  /** Last-mile destination carrier tracking number. */
  local_number?: string | null;
  /** Last-mile destination carrier name. */
  local_provider?: string | null;
  /** Last-mile destination carrier numeric code. */
  local_key?: number | null;
}

/** Carrier-level tracking records and event histories. */
export interface TrackInfoDetailTrackInfoTracking {
  /** Hash across all providers' events for change detection. */
  providers_hash?: number;
  /** Carriers participating in the shipment. For postal shipments, providers[0] and providers[1] represent origin/destination carriers. */
  providers?: ProviderTracking[];
}

/** Carrier-specific tracking channel and event timeline. */
export interface ProviderTracking {
  provider?: ProviderMeta;
  /** Carrier service type. */
  service_type?: string | null;
  /** Latest data synchronization status with the carrier (Success or Failure). */
  latest_sync_status?: ProviderTrackingLatestSyncStatus;
  /** UTC timestamp of the latest synchronization attempt. */
  latest_sync_time?: string | null;
  /** Hash computed over this provider's events array for change detection. */
  events_hash?: number;
  /** Tracking events returned by this carrier in reverse chronological order. */
  events?: TrackEvent[];
}

/** Carrier metadata. */
export interface ProviderMeta {
  /** 17TRACK numeric carrier code. */
  key?: number;
  /** Carrier name. */
  name?: string;
  /** Carrier display alias. */
  alias?: string | null;
  /** Carrier customer support phone number. */
  tel?: string | null;
  /** Carrier official website URL. */
  homepage?: string | null;
  /** Carrier country code (ISO 3166-1 alpha-2). */
  country?: string | null;
}

/** Latest data synchronization status with the carrier (Success or Failure). */
export type ProviderTrackingLatestSyncStatus = "Success" | "Failure";

export interface RealTimeTrackItem {
  /** Tracking number to query synchronously (strictly 1 tracking number per request). */
  number: string;
  /** Additional tracking parameter required by specific carriers. */
  param?: string;
  /** Optional 17TRACK numeric carrier code. Auto-detected if omitted. */
  carrier?: number;
  /** Optional last-mile destination carrier code (UPU postal numbers only). */
  final_carrier?: number;
  /** Query freshness mode: 0 = Standard (default, returns carrier tracking data cached within the past 3 hours, 1 quota); 1 = Instant (triggers an immediate live carrier fetch, 10 quotas). */
  cacheLevel?: number;
}

export interface TrackListQuery {
  /** Comma-separated tracking numbers to filter (up to 200 numbers). */
  number?: string;
  /** Filter by 17TRACK numeric carrier code. */
  carrier?: number;
  /** Filter by upload source (Api, Manual, or Import). */
  data_origin?: TrackListQueryDataOrigin;
  /** Filter by standardized main package status. */
  package_status?: LatestStatusStatus;
  /** Filter start time for registration (UTC, e.g. 2026-01-01). */
  register_time_from?: string;
  /** Filter end time for registration (UTC, e.g. 2026-02-01). */
  register_time_to?: string;
  /** Filter by automatic tracking state (Tracking or Stopped). */
  tracking_status?: TrackListQueryTrackingStatus;
  /** Filter start time for latest carrier tracking attempt (UTC). */
  track_time_from?: string;
  /** Filter end time for latest carrier tracking attempt (UTC). */
  track_time_to?: string;
  /** Filter start time for latest webhook push (UTC). */
  push_time_from?: string;
  /** Filter end time for latest webhook push (UTC). */
  push_time_to?: string;
  /** Filter by webhook push status (NotPushed, Success, or Failure). */
  push_status?: TrackListQueryPushStatus;
  /** Filter by HTTP status code returned by your webhook endpoint (e.g. 200). */
  push_status_code?: number;
  /** Filter start time when automatic tracking stopped (UTC). */
  stop_track_time_from?: string;
  /** Filter end time when automatic tracking stopped (UTC). */
  stop_track_time_to?: string;
  /** Page index (40 records per page). */
  page_no?: number;
  /** Sort order for returned tracking records. */
  order_by?: TrackListQueryOrderBy;
}

/** Filter by upload source (Api, Manual, or Import). */
export type TrackListQueryDataOrigin = "Api" | "Manual" | "Import";

/** Filter by automatic tracking state (Tracking or Stopped). */
export type TrackListQueryTrackingStatus = "Tracking" | "Stopped";

/** Filter by webhook push status (NotPushed, Success, or Failure). */
export type TrackListQueryPushStatus = "NotPushed" | "Success" | "Failure";

/** Sort order for returned tracking records. */
export type TrackListQueryOrderBy = "RegisterTimeAsc" | "RegisterTimeDesc" | "PushTimeAsc" | "PushTimeDesc" | "TrackTimeAsc" | "TrackTimeDesc";

export interface TrackListResponse {
  /** Pagination metadata. */
  page?: TrackListResponsePage;
  /** 0 indicates request succeeded. */
  code: number;
  data: TrackListResponseData;
}

/** Pagination metadata. */
export interface TrackListResponsePage {
  /** Total matching records. */
  data_total?: number;
  /** Total page count. */
  page_total?: number;
  /** Current page index. */
  page_no?: number;
  /** Records per page (default 40, maximum 40). */
  page_size?: number;
}

export interface TrackListResponseData {
  /** Matching tracking records on the requested page. */
  accepted?: TrackListItem[];
}

export interface TrackListItem {
  /** Tracking number. */
  number?: string;
  /** Additional tracking parameter value. */
  param?: string | null;
  /** Type of legacy additional tracking parameter. */
  param_type?: TrackListItemParamType;
  /** Upload source (Api, Manual, or Import). */
  data_origin?: TrackListQueryDataOrigin;
  /** 17TRACK numeric carrier code. */
  carrier?: number;
  /** Last-mile carrier code (0 if unset). */
  final_carrier?: number;
  /** Standardized main package status. */
  package_status?: LatestStatusStatus;
  /** Origin country code (ISO 3166-1 alpha-2). */
  shipping_country?: string | null;
  /** Destination country code (ISO 3166-1 alpha-2). */
  recipient_country?: string | null;
  /** UTC registration timestamp. */
  register_time?: string;
  /** Current automatic tracking state (Tracking or Stopped). */
  tracking_status?: TrackListQueryTrackingStatus;
  /** UTC timestamp of the latest tracking attempt. */
  track_time?: string | null;
  /** UTC timestamp of the latest webhook push. */
  push_time?: string | null;
  /** Latest webhook push status. */
  push_status?: TrackListQueryPushStatus;
  /** HTTP status code returned by the webhook endpoint. */
  push_status_code?: number | null;
  /** UTC timestamp when automatic tracking stopped. */
  stop_track_time?: string | null;
  /** Reason automatic tracking stopped (Expired, ByRequest, or InvalidCarrier). */
  stop_track_reason?: TrackListItemStopTrackReason | null;
  /** Whether the tracking number has been re-tracked. */
  is_retracked?: boolean;
  /** Number of times the carrier was changed (maximum 5). */
  carrier_change_count?: number;
  /** Custom tag attached to the shipment. */
  tag?: string | null;
  /** Associated order number. */
  order_no?: string | null;
  /** Order placed timestamp. */
  order_time?: string | null;
  /** Recipient notification email. */
  email?: string | null;
  /** Translation language code. */
  lang?: string | null;
  /** Custom shipment remark. */
  remark?: string | null;
  /** Timestamp of the latest carrier event. */
  latest_event_time?: string | null;
  /** Description text of the latest carrier event. */
  latest_event_info?: string | null;
  /** Order transit duration in days. */
  days_after_order?: number | null;
  /** Days elapsed without a new tracking update. */
  days_after_last_update?: number | null;
  /** Transit duration in days. */
  days_of_transit?: number | null;
  /** Total delivery duration in days for delivered shipments (0 otherwise). */
  days_of_transit_done?: number | null;
  /** Delivery timestamp in UTC (exact API property name: delievery_time). */
  delievery_time?: string | null;
  /** Carrier pickup timestamp (empty string if carrier event description is incomplete). */
  pickup_time?: string | null;
}

/** Type of legacy additional tracking parameter. */
export type TrackListItemParamType = "None" | "PostalCode" | "PhoneLast4Digits" | "CountryPostalCode" | "OriginOffice" | "Client";

/** Reason automatic tracking stopped (Expired, ByRequest, or InvalidCarrier). */
export type TrackListItemStopTrackReason = "Expired" | "ByRequest" | "InvalidCarrier";

export interface BatchOperationResponse {
  /** 0 indicates request succeeded. */
  code: number;
  data: BatchOperationResponseData;
}

export interface BatchOperationResponseData {
  /** Items accepted and processed successfully. */
  accepted?: TrackNumberRef[];
  /** Items that failed processing. */
  rejected?: RejectedItem[];
}

export interface ChangeCarrierItem {
  /** Registered tracking number to reassign. */
  number: string;
  /** Existing carrier code to replace. Required only when multiple carriers are registered under the same tracking number. */
  carrier_old?: number;
  /** New 17TRACK numeric carrier code to bind. */
  carrier_new: number;
  /** Existing last-mile carrier code to replace (UPU postal services only). */
  final_carrier_old?: number;
  /** New last-mile carrier code to bind (UPU postal services only). */
  final_carrier_new?: number;
}

export interface ChangeCarrierResponse {
  /** 0 indicates request succeeded. */
  code: number;
  data: ChangeCarrierResponseData;
}

export interface ChangeCarrierResponseData {
  /** Tracking numbers whose carrier binding was updated. */
  accepted?: ChangeCarrierAcceptedItem[];
  /** Tracking numbers that failed carrier update. */
  rejected?: RejectedItem[];
}

export interface ChangeCarrierAcceptedItem {
  /** Tracking number. */
  number?: string;
  /** Updated numeric carrier code. */
  carrier?: number;
  /** Updated last-mile carrier code (0 if unset). */
  final_carrier?: number;
}

export interface ChangeInfoItem {
  /** Registered tracking number. */
  number: string;
  /** 17TRACK numeric carrier code. */
  carrier?: number;
  /** Fields to modify (tag, param, lang). */
  items: ChangeInfoItemItems;
}

/** Fields to modify (tag, param, lang). */
export interface ChangeInfoItemItems {
  /** Custom tag (up to 100 characters). */
  tag?: string;
  /** Additional tracking parameter required by the carrier. */
  param?: string;
  /** Translation language code. */
  lang?: string;
}

export interface QuotaResponse {
  /** 0 indicates request succeeded. */
  code: number;
  data: QuotaResponseData;
}

export interface QuotaResponseData {
  /** Current total quota allocated to the account. */
  quota_total?: number;
  /** Total quota consumed so far. */
  quota_used?: number;
  /** Remaining usable tracking quota. */
  quota_remain?: number;
  /** Tracking quota consumed today. */
  today_used?: number;
  /** User-configured daily tracking quota limit (0 means no limit). */
  max_track_daily?: number;
  /** Free email notification quota allocated to the account. */
  free_email_quota?: number;
  /** Email notification quota consumed. */
  free_email_quotaused?: number;
}
