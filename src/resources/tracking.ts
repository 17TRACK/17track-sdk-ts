import { APIResource } from '../core/resource';
import type { RequestOptions } from '../core/request';
import type { BatchOperationResponse, ChangeCarrierItem, ChangeCarrierResponse, ChangeInfoItem, LatestStatusStatus, RealTimeTrackItem, RegisterItem, RegisterResponse, TrackInfoResponse, TrackListQueryDataOrigin, TrackListQueryOrderBy, TrackListQueryPushStatus, TrackListQueryTrackingStatus, TrackListResponse, TrackNumberRef } from '../models';

export class Tracking extends APIResource {
  /** Query registered tracking numbers filtered by number list (up to 200 comma-separated), carrier, upload source, package status, tracking status, push status, and UTC time windows. Returns 1 page of up to 40 records; does not initiate a carrier fetch. */
  list(body: TrackingListParams, options?: RequestOptions): Promise<TrackListResponse> {
    return this._client.request<TrackListResponse>({ method: "POST", path: "/gettracklist", body }, options);
  }

  /** Permanently delete up to 40 registered tracking numbers from your account. Deletion cannot be undone; re-registering a deleted number consumes a new quota. */
  delete(body: TrackingDeleteParams, options?: RequestOptions): Promise<BatchOperationResponse> {
    return this._client.request<BatchOperationResponse>({ method: "POST", path: "/deletetrack", body }, options);
  }

  /** Reassign the primary or last-mile carrier code for up to 40 actively tracked shipments. Each tracking number may change carriers at most 5 times. */
  changeCarrier(body: TrackingChangeCarrierParams, options?: RequestOptions): Promise<ChangeCarrierResponse> {
    return this._client.request<ChangeCarrierResponse>({ method: "POST", path: "/changecarrier", body }, options);
  }

  /** Update attached registration metadata (tag, additional tracking fields, lang, translation_mode, remark, order_no, order_time) for up to 40 registered tracking numbers. */
  changeInfo(body: TrackingChangeInfoParams, options?: RequestOptions): Promise<BatchOperationResponse> {
    return this._client.request<BatchOperationResponse>({ method: "POST", path: "/changeinfo", body }, options);
  }

  /** Retrieve the latest standardized status, 9-stage milestone timeline, shipping addresses, timeliness metrics, misc parcel info, and full carrier event history for up to 40 registered tracking numbers. Does not initiate a new carrier fetch. */
  getInfo(body: TrackingGetInfoParams, options?: RequestOptions): Promise<TrackInfoResponse> {
    return this._client.request<TrackInfoResponse>({ method: "POST", path: "/gettrackinfo", body }, options);
  }

  /** Synchronously query tracking details for 1 tracking number per request (maximum timeout: 30 seconds). Unregistered numbers are not saved to your account; registered numbers trigger a webhook if tracking data changes. Supports cacheLevel=0 (Standard, 3h cache, default, 1 quota) and cacheLevel=1 (Instant, live carrier fetch, 10 quotas). Unsupported carriers: USPS (21051), Royal Mail (11031), Australia Post (1151), Direct Freight Express (101066), DHL eCommerce US (7047), and DHL Global Forwarding (100766). */
  getRealTimeInfo(body: TrackingGetRealTimeInfoParams, options?: RequestOptions): Promise<TrackInfoResponse> {
    return this._client.request<TrackInfoResponse>({ method: "POST", path: "/getRealTimeTrackInfo", body }, options);
  }

  /** Queue up to 40 registered tracking numbers for manual webhook delivery through the universal push scheduler. */
  push(body: TrackingPushParams, options?: RequestOptions): Promise<BatchOperationResponse> {
    return this._client.request<BatchOperationResponse>({ method: "POST", path: "/push", body }, options);
  }

  /** Submit up to 40 tracking numbers per batch (~400,000 numbers/hour capacity) for automated background tracking. Pass all known additional fields (destination postal code, ship date, etc.) and 17TRACK automatically selects what each carrier requires. */
  register(body: TrackingRegisterParams, options?: RequestOptions): Promise<RegisterResponse> {
    return this._client.request<RegisterResponse>({ method: "POST", path: "/register", body }, options);
  }

  /** Restart automatic background tracking for up to 40 stopped tracking numbers. Each tracking number can only be restarted once. */
  retrack(body: TrackingRetrackParams, options?: RequestOptions): Promise<BatchOperationResponse> {
    return this._client.request<BatchOperationResponse>({ method: "POST", path: "/retrack", body }, options);
  }

  /** Stop automatic background tracking and webhook notifications for up to 40 actively tracked shipments. Opposite of /retrack. */
  stop(body: TrackingStopParams, options?: RequestOptions): Promise<BatchOperationResponse> {
    return this._client.request<BatchOperationResponse>({ method: "POST", path: "/stoptrack", body }, options);
  }
}

export interface TrackingListParams {
  number?: string;
  carrier?: number;
  data_origin?: TrackListQueryDataOrigin;
  package_status?: LatestStatusStatus;
  register_time_from?: string;
  register_time_to?: string;
  tracking_status?: TrackListQueryTrackingStatus;
  sync_status?: boolean;
  track_time_from?: string;
  track_time_to?: string;
  push_time_from?: string;
  push_time_to?: string;
  push_status?: TrackListQueryPushStatus;
  push_status_code?: number;
  stop_track_time_from?: string;
  stop_track_time_to?: string;
  page_no?: number;
  order_by?: TrackListQueryOrderBy;
}

export type TrackingDeleteParams = TrackNumberRef[];

export type TrackingChangeCarrierParams = ChangeCarrierItem[];

export type TrackingChangeInfoParams = ChangeInfoItem[];

export type TrackingGetInfoParams = TrackNumberRef[];

export type TrackingGetRealTimeInfoParams = RealTimeTrackItem[];

export type TrackingPushParams = TrackNumberRef[];

export type TrackingRegisterParams = RegisterItem[];

export type TrackingRetrackParams = TrackNumberRef[];

export type TrackingStopParams = TrackNumberRef[];
