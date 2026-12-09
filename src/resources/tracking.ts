import { APIResource } from '../core/resource';
import type { RequestOptions } from '../core/request';
import type { BatchResponseV1, ChangeCarrierItemV1, ChangeInfoItemV1Items, DeleteTrackItemV1, RegisterItemV1, RegisterResponseV1, TrackInfoResponseV1, TrackInfoResponseV1DataAcceptedItemTrackE, TrackListQueryV1PushState, TrackListQueryV1TrackingState, TrackListResponseV1, TrackNumberRefV1 } from '../models';

export class Tracking extends APIResource {
  /** Search registered tracking numbers in v1 by carrier, integer package_state, push_state, tracking_state, and UTC time windows. Returns compact keys (`w1`, `w2`, `b`, `c`, `e`, `rt`, `tt`, `pt`, `ps`, `st`, `sr`, `ir`, `ts`, `mc`, `tag`). */
  list(body: TrackingListParams, options?: RequestOptions): Promise<TrackListResponseV1> {
    return this._client.request<TrackListResponseV1>({ method: "POST", path: "/gettracklist", body }, options);
  }

  /** Delete registered tracking numbers from your account in v1. */
  delete(body: TrackingDeleteParams, options?: RequestOptions): Promise<BatchResponseV1> {
    return this._client.request<BatchResponseV1>({ method: "POST", path: "/deleteTrack", body }, options);
  }

  /** Change the primary or last-mile carrier code for up to 40 registered tracking numbers in v1. */
  changeCarrier(body: TrackingChangeCarrierParams, options?: RequestOptions): Promise<BatchResponseV1> {
    return this._client.request<BatchResponseV1>({ method: "POST", path: "/changecarrier", body }, options);
  }

  /** Modify supplementary tracking info (`tag` and `param`) for a registered tracking number in v1. Note: v1 /changeinfo accepts a single JSON object. */
  changeInfo(body: TrackingChangeInfoParams, options?: RequestOptions): Promise<BatchResponseV1> {
    return this._client.request<BatchResponseV1>({ method: "POST", path: "/changeinfo", body }, options);
  }

  /** Retrieve legacy v1 compact tracking information (`w1`, `w2`, `b`, `c`, `e`, `f`, `z0`, `z1`, `z2`, `z9`, `ygt*`, `ylt*`, `is*`, `ln*`, `hs`, `yt`, `zex`) for up to 40 registered tracking numbers. */
  getInfo(body: TrackingGetInfoParams, options?: RequestOptions): Promise<TrackInfoResponseV1> {
    return this._client.request<TrackInfoResponseV1>({ method: "POST", path: "/gettrackinfo", body }, options);
  }

  /** Queue up to 40 registered tracking numbers for manual webhook push delivery in Tracking API v1. */
  push(body: TrackingPushParams, options?: RequestOptions): Promise<BatchResponseV1> {
    return this._client.request<BatchResponseV1>({ method: "POST", path: "/push", body }, options);
  }

  /** Submit up to 40 tracking numbers per batch for automatic tracking in Tracking API v1 (deprecated; migrate to v2.4). */
  register(body: TrackingRegisterParams, options?: RequestOptions): Promise<RegisterResponseV1> {
    return this._client.request<RegisterResponseV1>({ method: "POST", path: "/register", body }, options);
  }

  /** Reactivate automatic tracking for up to 40 stopped tracking numbers in v1 (each number can be re-tracked once). */
  retrack(body: TrackingRetrackParams, options?: RequestOptions): Promise<BatchResponseV1> {
    return this._client.request<BatchResponseV1>({ method: "POST", path: "/retrack", body }, options);
  }

  /** Stop automatic tracking for up to 40 tracking numbers in v1. */
  stop(body: TrackingStopParams, options?: RequestOptions): Promise<BatchResponseV1> {
    return this._client.request<BatchResponseV1>({ method: "POST", path: "/stoptrack", body }, options);
  }
}

export interface TrackingListParams {
  number?: string;
  carrier?: number;
  register_time_from?: string;
  register_time_to?: string;
  tracking_time_from?: string;
  tracking_time_to?: string;
  push_time_from?: string;
  push_time_to?: string;
  push_state?: TrackListQueryV1PushState;
  stop_time_from?: string;
  stop_time_to?: string;
  package_state?: TrackInfoResponseV1DataAcceptedItemTrackE;
  tracking_state?: TrackListQueryV1TrackingState;
  page_no?: number;
}

export type TrackingDeleteParams = DeleteTrackItemV1[];

export type TrackingChangeCarrierParams = ChangeCarrierItemV1[];

export interface TrackingChangeInfoParams {
  number: string;
  carrier?: number;
  items: ChangeInfoItemV1Items;
}

export type TrackingGetInfoParams = TrackNumberRefV1[];

export type TrackingPushParams = TrackNumberRefV1[];

export type TrackingRegisterParams = RegisterItemV1[];

export type TrackingRetrackParams = TrackNumberRefV1[];

export type TrackingStopParams = TrackNumberRefV1[];
