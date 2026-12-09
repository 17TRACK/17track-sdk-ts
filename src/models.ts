export interface RegisterItem {
  /** Shipment tracking number (5-50 consecutive letters, digits, or hyphens). */
  number: string;
  /** Language code for logistics event descriptions (carrier official multilingual support or 32 third-party translation languages, e.g. en, zh-hans, de). */
  lang?: string;
  /** Fallback behavior when lang is not officially supported by the carrier: Denied (fail registration), UseDefaultLang (default, use carrier default language), or UseThirdPartyServices (use 3rd-party translation; consumes 1 extra quota upon first successful translation per number and language). */
  translation_mode?: RegisterItemTranslationMode;
  /** Recipient email address (up to 250 characters). When email notifications are enabled, status updates are sent here. */
  email?: string;
  /** Merchant order number (3-50 characters: letters, digits, or hyphens). */
  order_no?: string;
  /** Order placed timestamp used to compute scan performance (e.g. 2026/01/15). */
  order_time?: string;
  /** Optional 17TRACK numeric carrier code (e.g. 3011 for China Post, 100001 for DHL, 21051 for USPS). Auto-detected if omitted; returns -18019903 if unidentifiable. */
  carrier?: number;
  /** Optional last-mile destination carrier code (UPU postal numbers only). */
  final_carrier?: number;
  /** Enable automatic carrier detection (true by default). Ignored if a valid carrier code is supplied. */
  auto_detection?: boolean;
  /** Origin country code in ISO 3166-1 alpha-2 format. Helps 17TRACK enhance tracking accuracy and carrier auto-detection. */
  origin_country?: string;
  /** Shipping date in YYYY/MM/DD format. Additional field required by some carriers to retrieve tracking details. */
  ship_date?: string;
  /** Destination postal code. Additional field required by some carriers to retrieve tracking details. */
  destination_postal_code?: string;
  /** Destination country code in ISO 3166-1 alpha-2 format. Additional field required by some carriers. */
  destination_country?: string;
  /** Destination city name. Helps 17TRACK enhance tracking accuracy and carrier auto-detection. */
  destination_city?: string;
  /** Shipper name. Helps 17TRACK enhance tracking accuracy and carrier auto-detection. */
  shipper?: string;
  /** Consignee name. Helps 17TRACK enhance tracking accuracy and carrier auto-detection. */
  consignee?: string;
  /** Last 4 digits of the shipper's or recipient's phone number. Additional field required by some carriers. */
  phone_number_last_4?: string;
  /** Full phone number of the shipper or recipient. Additional field required by some carriers. */
  phone_number?: string;
  /** Brazilian Individual Taxpayer Registry (CPF) or National Registry of Legal Entities (CNPJ). Additional field required by some carriers. */
  cpf_or_cnpj?: string;
  special_tracking_info?: SpecialTrackingInfo;
  /** Custom tag for notes or internal order correlation (up to 100 characters). */
  tag?: string;
  /** Custom remark describing the shipment (up to 1,000 characters). */
  remark?: string;
}

/** Fallback behavior when lang is not officially supported by the carrier: Denied (fail registration), UseDefaultLang (default, use carrier default language), or UseThirdPartyServices (use 3rd-party translation; consumes 1 extra quota upon first successful translation per number and language). */
export type RegisterItemTranslationMode = "Denied" | "UseDefaultLang" | "UseThirdPartyServices";

/** Carrier-specific query channel selector and value required by certain carriers with multiple lookup modes. */
export interface SpecialTrackingInfo {
  /** Available query channel type provided by the carrier. */
  number_type?: string;
  /** Parameter value corresponding to the chosen query channel. */
  parameter?: string;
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
  /** Legacy additional parameter retained for backward compatibility. */
  param?: string | null;
  /** Configured translation language code. */
  lang?: string | null;
  /** Origin country code in ISO 3166-1 alpha-2 format. Helps 17TRACK enhance tracking accuracy and carrier auto-detection. */
  origin_country?: string;
  /** Shipping date in YYYY/MM/DD format. Additional field required by some carriers to retrieve tracking details. */
  ship_date?: string;
  /** Destination postal code. Additional field required by some carriers to retrieve tracking details. */
  destination_postal_code?: string;
  /** Destination country code in ISO 3166-1 alpha-2 format. Additional field required by some carriers. */
  destination_country?: string;
  /** Destination city name. Helps 17TRACK enhance tracking accuracy and carrier auto-detection. */
  destination_city?: string;
  /** Shipper name. Helps 17TRACK enhance tracking accuracy and carrier auto-detection. */
  shipper?: string;
  /** Consignee name. Helps 17TRACK enhance tracking accuracy and carrier auto-detection. */
  consignee?: string;
  /** Last 4 digits of the shipper's or recipient's phone number. Additional field required by some carriers. */
  phone_number_last_4?: string;
  /** Full phone number of the shipper or recipient. Additional field required by some carriers. */
  phone_number?: string;
  /** Brazilian Individual Taxpayer Registry (CPF) or National Registry of Legal Entities (CNPJ). Additional field required by some carriers. */
  cpf_or_cnpj?: string;
  special_tracking_info?: SpecialTrackingInfo;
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
  /** Carrier's current tracking event language code (null if undetermined). */
  provider_lang?: string | null;
  /** Official carrier notice or explanation for tracking anomalies (added in v2.4). */
  provider_tips?: string | null;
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
  /** Optional 17TRACK numeric carrier code. Auto-detected if omitted; returns -18019903 if unidentifiable. */
  carrier?: number;
  /** Optional last-mile destination carrier code (UPU postal numbers only). */
  final_carrier?: number;
  /** Origin country code in ISO 3166-1 alpha-2 format. Helps 17TRACK enhance tracking accuracy and carrier auto-detection. */
  origin_country?: string;
  /** Shipping date in YYYY/MM/DD format. Additional field required by some carriers to retrieve tracking details. */
  ship_date?: string;
  /** Destination postal code. Additional field required by some carriers to retrieve tracking details. */
  destination_postal_code?: string;
  /** Destination country code in ISO 3166-1 alpha-2 format. Additional field required by some carriers. */
  destination_country?: string;
  /** Destination city name. Helps 17TRACK enhance tracking accuracy and carrier auto-detection. */
  destination_city?: string;
  /** Shipper name. Helps 17TRACK enhance tracking accuracy and carrier auto-detection. */
  shipper?: string;
  /** Consignee name. Helps 17TRACK enhance tracking accuracy and carrier auto-detection. */
  consignee?: string;
  /** Last 4 digits of the shipper's or recipient's phone number. Additional field required by some carriers. */
  phone_number_last_4?: string;
  /** Full phone number of the shipper or recipient. Additional field required by some carriers. */
  phone_number?: string;
  /** Brazilian Individual Taxpayer Registry (CPF) or National Registry of Legal Entities (CNPJ). Additional field required by some carriers. */
  cpf_or_cnpj?: string;
  special_tracking_info?: SpecialTrackingInfo;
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
  /** Filter by latest carrier data synchronization result (true = sync successful, false = sync failed; added in v2.4). */
  sync_status?: boolean;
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
  /** Legacy additional parameter retained for backward compatibility. */
  param?: string | null;
  /** Type of legacy additional tracking parameter. */
  param_type?: TrackListItemParamType;
  /** Origin country code in ISO 3166-1 alpha-2 format. Helps 17TRACK enhance tracking accuracy and carrier auto-detection. */
  origin_country?: string;
  /** Shipping date in YYYY/MM/DD format. Additional field required by some carriers to retrieve tracking details. */
  ship_date?: string;
  /** Destination postal code. Additional field required by some carriers to retrieve tracking details. */
  destination_postal_code?: string;
  /** Destination country code in ISO 3166-1 alpha-2 format. Additional field required by some carriers. */
  destination_country?: string;
  /** Destination city name. Helps 17TRACK enhance tracking accuracy and carrier auto-detection. */
  destination_city?: string;
  /** Shipper name. Helps 17TRACK enhance tracking accuracy and carrier auto-detection. */
  shipper?: string;
  /** Consignee name. Helps 17TRACK enhance tracking accuracy and carrier auto-detection. */
  consignee?: string;
  /** Last 4 digits of the shipper's or recipient's phone number. Additional field required by some carriers. */
  phone_number_last_4?: string;
  /** Full phone number of the shipper or recipient. Additional field required by some carriers. */
  phone_number?: string;
  /** Brazilian Individual Taxpayer Registry (CPF) or National Registry of Legal Entities (CNPJ). Additional field required by some carriers. */
  cpf_or_cnpj?: string;
  special_tracking_info?: SpecialTrackingInfo;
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
  /** Latest carrier data synchronization status (true = successful, false = failed; added in v2.4). */
  sync_status?: boolean;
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
  items: ChangeInfoFields;
}

/** Set of supplementary fields to update on a registered shipment. */
export interface ChangeInfoFields {
  /** Custom tag (up to 100 characters). */
  tag?: string;
  /** Origin country code in ISO 3166-1 alpha-2 format. Helps 17TRACK enhance tracking accuracy and carrier auto-detection. */
  origin_country?: string;
  /** Shipping date in YYYY/MM/DD format. Additional field required by some carriers to retrieve tracking details. */
  ship_date?: string;
  /** Destination postal code. Additional field required by some carriers to retrieve tracking details. */
  destination_postal_code?: string;
  /** Destination country code in ISO 3166-1 alpha-2 format. Additional field required by some carriers. */
  destination_country?: string;
  /** Destination city name. Helps 17TRACK enhance tracking accuracy and carrier auto-detection. */
  destination_city?: string;
  /** Shipper name. Helps 17TRACK enhance tracking accuracy and carrier auto-detection. */
  shipper?: string;
  /** Consignee name. Helps 17TRACK enhance tracking accuracy and carrier auto-detection. */
  consignee?: string;
  /** Last 4 digits of the shipper's or recipient's phone number. Additional field required by some carriers. */
  phone_number_last_4?: string;
  /** Full phone number of the shipper or recipient. Additional field required by some carriers. */
  phone_number?: string;
  /** Brazilian Individual Taxpayer Registry (CPF) or National Registry of Legal Entities (CNPJ). Additional field required by some carriers. */
  cpf_or_cnpj?: string;
  special_tracking_info?: SpecialTrackingInfo;
  /** Target translation language code for logistics events. */
  lang?: string;
  /** Fallback translation behavior when the carrier does not officially support lang (Denied, UseDefaultLang, or UseThirdPartyServices). */
  translation_mode?: RegisterItemTranslationMode;
  /** Custom shipment remark (up to 1,000 characters). */
  remark?: string;
  /** Merchant order number (3-50 characters). */
  order_no?: string;
  /** Order placed date (e.g. 2026/01/15). */
  order_time?: string;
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

export interface AwbRegisterItem {
  /** Standard 11-digit Air Waybill number (`3 digits + hyphen + 8 digits`). */
  number: string;
  /** Optional custom order reference (up to 100 characters). */
  tag?: string;
}

export interface AwbBatchResponse {
  /** 0 indicates request succeeded. */
  code: number;
  data: AwbBatchResponseData;
}

export interface AwbBatchResponseData {
  accepted?: AwbAcceptedItem[];
  rejected?: AwbRejectedItem[];
}

export interface AwbAcceptedItem {
  /** Air Waybill number. */
  number?: string;
  /** Custom tag. */
  tag?: string | null;
}

export interface AwbRejectedItem {
  /** Rejected Air Waybill number. */
  number?: string;
  error?: AwbErrorDetail;
}

export interface AwbErrorDetail {
  /** Air Cargo error code (e.g. -18019602). */
  code?: number;
  /** Error explanation. */
  message?: string;
}

export interface AwbTrackListQuery {
  /** Air Waybill number. */
  number?: string;
  /** Airline ICAO code (e.g. QTR for Qatar Airways). */
  icao?: string;
  /** Registration start date (UTC). */
  register_time_from?: string;
  /** Registration end date (UTC). */
  register_time_to?: string;
  /** Latest tracking start date (UTC). */
  track_time_from?: string;
  /** Latest tracking end date (UTC). */
  track_time_to?: string;
  /** Auto-tracking status (Tracking or Stopped). */
  tracking_status?: TrackListQueryTrackingStatus;
  /** Latest push start date (UTC). */
  push_time_from?: string;
  /** Latest push end date (UTC). */
  push_time_to?: string;
  /** Latest webhook push status. */
  push_status?: TrackListQueryPushStatus;
  /** Stop tracking start date (UTC). */
  stop_track_time_from?: string;
  /** Stop tracking end date (UTC). */
  stop_track_time_to?: string;
  /** Air Waybill main status (7 enum values). */
  package_status?: AwbTrackListQueryPackageStatus;
  /** Result sort order. */
  order_by?: TrackListQueryOrderBy;
  /** Page index (40 records per page). */
  page_no?: number;
}

/** Air Waybill main status (7 enum values). */
export type AwbTrackListQueryPackageStatus = "NotFound" | "Booked" | "Received" | "InTransit" | "Arrived" | "Notified" | "Delivered";

export interface AwbTrackListResponse {
  page?: AwbTrackListResponsePage;
  /** 0 indicates request succeeded. */
  code: number;
  data: AwbTrackListResponseData;
}

export interface AwbTrackListResponsePage {
  /** Total matching waybills. */
  data_total?: number;
  /** Total pages. */
  page_total?: number;
  /** Current page index. */
  page_no?: number;
  /** Records per page (40). */
  page_size?: number;
}

export interface AwbTrackListResponseData {
  accepted?: AwbTrackListItem[];
}

export interface AwbTrackListItem {
  /** Air Waybill number. */
  number?: string;
  /** Airline ICAO code. */
  icao?: string;
  /** Departure airport or city name. */
  origin?: string;
  /** Departure airport IATA code. */
  origin_iata?: string;
  /** Arrival airport or city name. */
  destination?: string;
  /** Arrival airport IATA code. */
  destination_iata?: string;
  /** Number of cargo pieces. */
  pieces?: string;
  /** Cargo weight with unit. */
  weight?: string;
  /** Cargo volume. */
  volume?: string;
  /** Split shipment indicator. */
  is_house_awb?: string;
  /** Registration UTC timestamp. */
  register_time?: string;
  /** Auto-tracking status. */
  tracking_status?: TrackListQueryTrackingStatus;
  /** Air Waybill main status. */
  package_status?: AwbTrackListQueryPackageStatus;
  /** Latest tracking UTC timestamp. */
  track_time?: string | null;
  /** Latest push UTC timestamp. */
  push_time?: string | null;
  /** Latest push status. */
  push_status?: string;
  /** Webhook HTTP status code. */
  push_status_code?: number | null;
  /** Stop tracking UTC timestamp. */
  stop_track_time?: string | null;
  /** Reason auto-tracking stopped. */
  stop_track_reason?: TrackListItemStopTrackReason | null;
  /** Whether tracking has been restarted. */
  is_retracked?: boolean;
  /** User-defined custom tag. */
  tag?: string | null;
}

export interface AwbNumberRef {
  /** Air Waybill number (`3 digits + hyphen + 8 digits`). */
  number: string;
}

export interface AwbTrackInfoResponse {
  /** 0 indicates request succeeded. */
  code: number;
  data: AwbTrackInfoResponseData;
}

export interface AwbTrackInfoResponseData {
  accepted?: AwbTrackInfoDetail[];
  rejected?: AwbRejectedItem[];
}

export interface AwbTrackInfoDetail {
  /** Air Waybill number. */
  number?: string;
  /** 17TRACK numeric airline code. */
  carrier?: number;
  /** Airline ICAO code. */
  icao?: string;
  /** Custom tag. */
  tag?: string | null;
  track_info?: AwbTrackInfoDetailTrackInfo;
}

export interface AwbTrackInfoDetailTrackInfo {
  /** Active flight summary and airport routing. */
  active?: AwbTrackInfoDetailTrackInfoActive;
  /** Full shipment synchronization status, basic AWB info, flight segments, and tracking events. */
  shipment?: AwbTrackInfoDetailTrackInfoShipment;
}

/** Active flight summary and airport routing. */
export interface AwbTrackInfoDetailTrackInfoActive {
  /** Current or most recent flight leg. */
  latest_flight?: AwbTrackInfoDetailTrackInfoActiveLatestFlight;
  /** Whether the shipment is split (House AWB). */
  is_house_awb?: boolean;
  flight_routes?: AwbTrackInfoDetailTrackInfoActiveFlightRoutes;
}

/** Current or most recent flight leg. */
export interface AwbTrackInfoDetailTrackInfoActiveLatestFlight {
  /** Flight number. */
  flight_no?: string;
  departure?: AwbFlightTimestamp;
  arrived?: AwbFlightTimestamp;
}

export interface AwbFlightTimestamp {
  /** Key time type: STD, STA, ETD, ETA, ATD, ATA, UTD, or UTA. */
  date_type?: AwbFlightTimestampDateType;
  /** Flight departure or arrival timestamp (ISO-8601). */
  date?: string | null;
}

/** Key time type: STD, STA, ETD, ETA, ATD, ATA, UTD, or UTA. */
export type AwbFlightTimestampDateType = "STD" | "STA" | "ETD" | "ETA" | "ATD" | "ATA" | "UTD" | "UTA";

export interface AwbTrackInfoDetailTrackInfoActiveFlightRoutes {
  /** Flight routing strings (e.g. CAN > IST > OSL). */
  airport_routes?: string[];
}

/** Full shipment synchronization status, basic AWB info, flight segments, and tracking events. */
export interface AwbTrackInfoDetailTrackInfoShipment {
  /** Hash of shipment data for change detection. */
  latest_hash?: number;
  /** Latest tracking synchronization status (Success). */
  latest_sync_status?: string;
  /** Last tracking synchronization UTC timestamp. */
  latest_sync_time?: string;
  latest_status?: AwbTrackInfoDetailTrackInfoShipmentLatestStatus;
  awb_info?: AwbBasicInfo;
  /** Flight segment schedule and actual departure/arrival records. */
  awb_transport_infos?: AwbTransportLeg[];
  /** Detailed airline cargo tracking event history. */
  awb_tracking_infos?: AwbTrackingEvent[];
}

export interface AwbTrackInfoDetailTrackInfoShipmentLatestStatus {
  /** Standardized Air Waybill main status. */
  status?: AwbTrackListQueryPackageStatus;
}

/** Basic Air Waybill metadata. */
export interface AwbBasicInfo {
  /** Air Waybill name. */
  name?: string;
  /** Number of cargo pieces. */
  pieces?: number;
  /** Cargo weight value. */
  weight?: string;
  /** Weight unit (e.g. kg). */
  weight_unit?: string;
  /** Cargo volume value. */
  volume?: string;
  /** Volume unit. */
  volume_unit?: string;
  /** Origin airport IATA code. */
  origin_iata?: string;
  /** Origin airport or city name. */
  origin?: string;
  /** Destination airport IATA code. */
  destination_iata?: string;
  /** Destination airport or city name. */
  destination?: string;
  /** Shipper name. */
  shipper?: string;
  /** Shipper phone number. */
  shipper_phone?: string;
  /** Consignee name. */
  consignee?: string;
  /** Consignee phone number. */
  consignee_phone?: string;
  /** Raw airline AWB status text. */
  status?: string;
}

/** Flight segment schedule and actual timestamps. */
export interface AwbTransportLeg {
  /** Flight number. */
  flight_no?: string;
  /** Scheduled departure time (ISO-8601). */
  std?: string;
  /** Scheduled arrival time (ISO-8601). */
  sta?: string;
  /** Estimated departure time (ISO-8601). */
  etd?: string;
  /** Estimated arrival time (ISO-8601). */
  eta?: string;
  /** Actual departure time (ISO-8601). */
  atd?: string;
  /** Actual arrival time (ISO-8601). */
  ata?: string;
  /** Unknown-type departure time (ISO-8601). */
  utd?: string;
  /** Unknown-type arrival time (ISO-8601). */
  uta?: string;
  /** Segment origin airport IATA code. */
  origin_iata?: string;
  /** Segment origin airport or city name. */
  origin?: string;
  /** Segment destination airport IATA code. */
  destination_iata?: string;
  /** Segment destination airport or city name. */
  destination?: string;
  /** Piece count on this flight segment. */
  pieces?: number;
  /** Weight on this flight segment. */
  weight?: string;
  /** Weight unit. */
  weight_unit?: string;
  /** Volume on this flight segment. */
  volume?: string;
  /** Volume unit. */
  volume_unit?: string;
  /** Segment status text provided by airline. */
  status?: string;
}

/** Airline cargo milestone or IATA Cargo-IMP status event. */
export interface AwbTrackingEvent {
  /** Associated flight number. */
  flight_no?: string;
  /** IATA Cargo-IMP status code (e.g. MAN, DEP, ARR, DLV). */
  status_code?: string;
  /** Tracking event details. */
  description?: string;
  /** Event occurrence timestamp (ISO-8601). */
  date?: string;
  /** Whether this event is planned rather than actual. */
  planned?: boolean;
  /** Airport station IATA code. */
  station?: string;
  /** Piece count. */
  pieces?: number;
  /** Cargo weight. */
  weight?: string;
  /** Weight unit. */
  weight_unit?: string;
  /** Cargo volume. */
  volume?: string;
  /** Volume unit. */
  volume_unit?: string;
}
