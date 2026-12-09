import { APIResource } from '../core/resource';
import type { RequestOptions } from '../core/request';
import type { QuotaResponse } from '../models';

export class Quota extends APIResource {
  /** Query total quota, used quota, remaining quota, today's usage, daily quota limit, and free email quota for the authenticated 17TRACK API key. No request parameters required. */
  get(options?: RequestOptions): Promise<QuotaResponse> {
    return this._client.request<QuotaResponse>({ method: "POST", path: "/getquota" }, options);
  }
}
