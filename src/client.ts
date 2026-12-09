import { APIClient, readEnv } from './core/request';
import type { ClientOptions } from './core/request';
import { Tracking } from './resources/tracking';

/** The 17TRACK API client. */
export class TrackingClient extends APIClient {
  readonly tracking: Tracking;

  constructor(options: ClientOptions = {}) {
    super({ ...options, apiKey: options.apiKey ?? readEnv("17TRACK_API_KEY") });
    this.tracking = new Tracking(this);
  }
}
