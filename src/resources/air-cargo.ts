import { APIResource } from '../core/resource';
import type { RequestOptions } from '../core/request';
import type { AwbBatchResponse, AwbNumberRef, AwbRegisterItem, AwbTrackInfoResponse, AwbTrackListQueryPackageStatus, AwbTrackListResponse, TrackListQueryOrderBy, TrackListQueryPushStatus, TrackListQueryTrackingStatus } from '../models';

export class AirCargo extends APIResource {
  /** Query registered Air Waybills (1 page per call, 40 records per page) filtered by number, airline ICAO code, package status, auto-tracking status, push status, and timestamps. Does not initiate a new airline fetch. */
  list(body: AirCargoListParams, options?: RequestOptions): Promise<AwbTrackListResponse> {
    return this._client.request<AwbTrackListResponse>({ method: "POST", path: "/awb/v2/gettracklist", body }, options);
  }

  /** Delete up to 40 registered Air Waybill numbers. Deleted waybills stop tracking and no longer trigger push notifications. */
  delete(body: AirCargoDeleteParams, options?: RequestOptions): Promise<AwbBatchResponse> {
    return this._client.request<AwbBatchResponse>({ method: "POST", path: "/awb/v2/deletetrack", body }, options);
  }

  /** Retrieve complete Air Waybill details including active latest flight, airport routes, basic AWB info, flight transport legs (`std`/`sta`/`etd`/`eta`/`atd`/`ata`/`utd`/`uta`), and airline cargo tracking events for up to 40 AWB numbers. Does not start a new query. */
  getInfo(body: AirCargoGetInfoParams, options?: RequestOptions): Promise<AwbTrackInfoResponse> {
    return this._client.request<AwbTrackInfoResponse>({ method: "POST", path: "/awb/v2/gettrackinfo", body }, options);
  }

  /** Trigger an immediate `AWB_UPDATED` webhook push to your configured endpoint for up to 40 Air Waybill numbers. */
  push(body: AirCargoPushParams, options?: RequestOptions): Promise<AwbBatchResponse> {
    return this._client.request<AwbBatchResponse>({ method: "POST", path: "/awb/v2/push", body }, options);
  }

  /** Register up to 40 Air Waybill numbers (`3 digits + hyphen + 8 digits`, e.g. `172-56846414`) in 17TRACK's automatic tracking system. Airline is resolved automatically from the 3-digit IATA prefix. */
  register(body: AirCargoRegisterParams, options?: RequestOptions): Promise<AwbBatchResponse> {
    return this._client.request<AwbBatchResponse>({ method: "POST", path: "/awb/v2/register", body }, options);
  }

  /** Reactivate automatic airline tracking for up to 40 stopped Air Waybill numbers. Each waybill can only be reactivated once. */
  retrack(body: AirCargoRetrackParams, options?: RequestOptions): Promise<AwbBatchResponse> {
    return this._client.request<AwbBatchResponse>({ method: "POST", path: "/awb/v2/retrack", body }, options);
  }

  /** Stop automatic airline tracking and webhook notifications for up to 40 Air Waybill numbers. Stopped waybills can be reactivated once via /retrack. */
  stop(body: AirCargoStopParams, options?: RequestOptions): Promise<AwbBatchResponse> {
    return this._client.request<AwbBatchResponse>({ method: "POST", path: "/awb/v2/stoptrack", body }, options);
  }
}

export interface AirCargoListParams {
  number?: string;
  icao?: string;
  register_time_from?: string;
  register_time_to?: string;
  track_time_from?: string;
  track_time_to?: string;
  tracking_status?: TrackListQueryTrackingStatus;
  push_time_from?: string;
  push_time_to?: string;
  push_status?: TrackListQueryPushStatus;
  stop_track_time_from?: string;
  stop_track_time_to?: string;
  package_status?: AwbTrackListQueryPackageStatus;
  order_by?: TrackListQueryOrderBy;
  page_no?: number;
}

export type AirCargoDeleteParams = AwbNumberRef[];

export type AirCargoGetInfoParams = AwbNumberRef[];

export type AirCargoPushParams = AwbNumberRef[];

export type AirCargoRegisterParams = AwbRegisterItem[];

export type AirCargoRetrackParams = AwbNumberRef[];

export type AirCargoStopParams = AwbNumberRef[];
