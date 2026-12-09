import { APIClient, readEnv } from './core/request';
import type { ClientOptions } from './core/request';
import { AirCargo } from './resources/air-cargo';
import { Quota } from './resources/quota';
import { Tracking } from './resources/tracking';

/** The 17TRACK API client. */
export class TrackingClient extends APIClient {
  readonly airCargo: AirCargo;
  readonly quota: Quota;
  readonly tracking: Tracking;

  constructor(options: ClientOptions = {}) {
    super({ ...options, apiKey: options.apiKey ?? readEnv("17TRACK_API_KEY") });
    this.airCargo = new AirCargo(this);
    this.quota = new Quota(this);
    this.tracking = new Tracking(this);
  }
}
