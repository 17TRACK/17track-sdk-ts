export interface RegisterItemV1 {
  /** Tracking number (5-50 consecutive letters and digits). */
  number: string;
  /** Additional carrier-required parameter (e.g. postal code, ship date, FR-1000AA, or 1-1000000). */
  extra_param?: string;
  /** Optional numeric carrier code. Auto-detected for UPU/partner numbers when omitted. */
  carrier?: number;
  /** Last-mile carrier code (UPU postal numbers only). */
  final_carrier?: number;
  /** Enable automatic carrier detection when carrier is omitted (defaults to false in v1). */
  auto_detection?: boolean;
  /** Custom registration tag (up to 100 characters). */
  tag?: string;
}

export interface RegisterResponseV1 {
  /** Error status code (0 means success). */
  code?: number;
  data?: RegisterResponseV1Data;
}

export interface RegisterResponseV1Data {
  accepted?: RegisterResponseV1DataAcceptedItem[];
  rejected?: RegisterResponseV1DataRejectedItem[];
}

export interface RegisterResponseV1DataAcceptedItem {
  /** Detection method: 1 = accurate detection, 2 = user-supplied, 3 = automatic guess. */
  origin?: number;
  number?: string;
  carrier?: number;
}

export interface RegisterResponseV1DataRejectedItem {
  number?: string;
  carrier?: number;
  error?: ErrorDetailV1;
}

export interface ErrorDetailV1 {
  /** 17TRACK negative error code. */
  code?: number;
  /** Error description. */
  message?: string;
}

export interface TrackNumberRefV1 {
  /** Tracking number (5-50 consecutive letters and digits). */
  number: string;
  /** Carrier code. If omitted and multiple carriers exist for the same number, all records are processed. */
  carrier?: number;
}

export interface TrackInfoResponseV1 {
  /** Error status code (0 means success). */
  code?: number;
  data?: TrackInfoResponseV1Data;
}

export interface TrackInfoResponseV1Data {
  accepted?: TrackInfoResponseV1DataAcceptedItem[];
  rejected?: RegisterResponseV1DataRejectedItem[];
}

export interface TrackInfoResponseV1DataAcceptedItem {
  /** Tracking number. */
  number?: string;
  /** Custom registration tag. */
  tag?: string;
  /** Legacy v1 compact tracking structure. */
  track?: TrackInfoResponseV1DataAcceptedItemTrack;
}

/** Legacy v1 compact tracking structure. */
export interface TrackInfoResponseV1DataAcceptedItemTrack {
  /** First carrier code. */
  w1?: number;
  /** Second carrier code. */
  w2?: number;
  /** Origin country numeric code (country.all.json). */
  b?: number;
  /** Destination country numeric code (country.all.json). */
  c?: number;
  z0?: EventV1;
  /** First carrier event array (descending order). */
  z1?: EventV1[];
  /** Second carrier event array (descending order). */
  z2?: EventV1[];
  /** Cooperation e-commerce carrier event array (descending order). */
  z9?: EventV1[];
  /** First carrier query latency in ms. */
  ygt1?: number;
  /** Second carrier query latency in ms. */
  ygt2?: number;
  /** Cooperation e-commerce carrier query latency in ms. */
  ygt9?: number;
  /** Last tracking time of first carrier (2079-01-01 means invalid). */
  ylt1?: string;
  /** Last tracking time of second carrier (2079-01-01 means invalid). */
  ylt2?: string;
  /** Last tracking time of cooperation carrier (2079-01-01 means invalid). */
  ylt9?: string;
  /** First carrier tracking status (0=UnableToTrack, 1=Normal, 2=NotFound, 10=WebError, 11=ProcessError, 12=ServiceError, 20-22=CacheError). */
  is1?: number;
  /** Second carrier tracking status (valid when w2 != 0). */
  is2?: number;
  /** First carrier event language. */
  ln1?: string | null;
  /** Second carrier event language. */
  ln2?: string | null;
  /** Cooperation carrier event language. */
  ln9?: string | null;
  /** Hash value of the latest event. */
  hs?: number;
  /** Legacy integer package status (0=NotFound, 10=InTransit, 20=Expired, 30=PickUp, 35=Undelivered, 40=Delivered, 50=Alert). */
  e?: TrackInfoResponseV1DataAcceptedItemTrackE;
  /** Delivery transit duration (for delivered parcels; -1 means invalid). */
  f?: number;
  /** Other prompt information. */
  yt?: string;
  /** Tracking information extension. */
  zex?: TrackInfoResponseV1DataAcceptedItemTrackZex;
}

/** Legacy v1 compact tracking event object. */
export interface EventV1 {
  /** Event time string (may not be ISO-formatted; handle as string). */
  a?: string;
  /** Location mapping (unused). */
  b?: string | null;
  /** Event location. */
  c?: string;
  /** Event location extension. */
  d?: string;
  /** Event content description. */
  z?: string;
}

/** Legacy integer package status (0=NotFound, 10=InTransit, 20=Expired, 30=PickUp, 35=Undelivered, 40=Delivered, 50=Alert). */
export type TrackInfoResponseV1DataAcceptedItemTrackE = 0 | 10 | 20 | 30 | 35 | 40 | 50;

/** Tracking information extension. */
export interface TrackInfoResponseV1DataAcceptedItemTrackZex {
  /** Original shipping channel code. */
  trC?: number;
  /** Original tracking number. */
  trN?: string;
}

export interface TrackListQueryV1 {
  /** Tracking number. */
  number?: string;
  /** Carrier code. */
  carrier?: number;
  /** Register time start (UTC). */
  register_time_from?: string;
  /** Register time end (UTC). */
  register_time_to?: string;
  /** Latest tracked time start (UTC). */
  tracking_time_from?: string;
  /** Latest tracked time end (UTC). */
  tracking_time_to?: string;
  /** Latest pushed time start (UTC). */
  push_time_from?: string;
  /** Latest pushed time end (UTC). */
  push_time_to?: string;
  /** Push status: 0 = Not pushed, 1 = Success, 2 = Failure. */
  push_state?: TrackListQueryV1PushState;
  /** Tracking stopped time start (UTC). */
  stop_time_from?: string;
  /** Tracking stopped time end (UTC). */
  stop_time_to?: string;
  /** Legacy integer package status. */
  package_state?: TrackInfoResponseV1DataAcceptedItemTrackE;
  /** Tracking status: 1 = Automatic tracking, 0 = Tracking stopped. */
  tracking_state?: TrackListQueryV1TrackingState;
  /** Page number (default 1). */
  page_no?: number;
}

/** Push status: 0 = Not pushed, 1 = Success, 2 = Failure. */
export type TrackListQueryV1PushState = 0 | 1 | 2;

/** Tracking status: 1 = Automatic tracking, 0 = Tracking stopped. */
export type TrackListQueryV1TrackingState = 0 | 1;

export interface TrackListResponseV1 {
  /** Error status code (0 means success). */
  code?: number;
  data?: TrackListResponseV1Data;
}

export interface TrackListResponseV1Data {
  accepted?: TrackListResponseV1DataAcceptedItem[];
  /** Filter condition errors. */
  errors?: ErrorDetailV1[];
}

export interface TrackListResponseV1DataAcceptedItem {
  /** Tracking number. */
  number?: string;
  /** First carrier code. */
  w1?: number;
  /** Second carrier code. */
  w2?: number;
  /** Origin country numeric code. */
  b?: number;
  /** Destination country numeric code. */
  c?: number;
  /** Integer package status. */
  e?: number;
  /** Register time (UTC). */
  rt?: string;
  /** Latest tracked time (UTC). */
  tt?: string;
  /** Latest pushed time (UTC). */
  pt?: string;
  /** Pushed HTTP status code. */
  ps?: number;
  /** Tracking stopped time (UTC). */
  st?: string;
  /** Stop reason: 1 = Expiration rules, 2 = API request, 3 = Manual operation, 4 = Invalid carrier. */
  sr?: number;
  /** Whether re-track has been used. */
  ir?: boolean;
  /** Tracking status (true = tracking, false = stopped). */
  ts?: boolean;
  /** Carrier modification count. */
  mc?: number;
  /** Custom tag. */
  tag?: string | null;
}

export interface BatchResponseV1 {
  /** Error status code (0 means success). */
  code?: number;
  data?: BatchResponseV1Data;
}

export interface BatchResponseV1Data {
  accepted?: TrackNumberRefV1[];
  rejected?: RegisterResponseV1DataRejectedItem[];
}

export interface ChangeCarrierItemV1 {
  /** Registered tracking number. */
  number: string;
  /** Old carrier code (required when multiple carriers share the same number). */
  carrier_old?: number;
  /** New carrier code. */
  carrier_new: number;
  /** Old last-mile carrier code (postal logistics only). */
  final_carrier_old?: number;
  /** New last-mile carrier code (postal logistics only). */
  final_carrier_new?: number;
}

export interface ChangeInfoItemV1 {
  /** Registered tracking number. */
  number: string;
  /** Carrier code. */
  carrier?: number;
  /** Data items to update (tag and param). */
  items: ChangeInfoItemV1Items;
}

/** Data items to update (tag and param). */
export interface ChangeInfoItemV1Items {
  /** Custom tag (up to 100 characters). */
  tag?: string;
  /** Additional tracking parameter. */
  param?: string;
}

export interface DeleteTrackItemV1 {
  /** Registered tracking number. */
  number: string;
  /** Carrier code. */
  carrier: number;
}
