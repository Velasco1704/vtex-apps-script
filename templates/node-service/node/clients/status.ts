import type { InstanceOptions, IOContext } from '@vtex/api'
import { ExternalClient } from '@vtex/api'

// Example of an outbound REST client. Hosts must be declared in the
// `outbound-access` policies of manifest.json.
export class StatusClient extends ExternalClient {
  constructor(context: IOContext, options?: InstanceOptions) {
    super('http://httpstat.us', context, options)
  }

  public async getStatus(code: number): Promise<string> {
    return this.http.get(`/${code}`, {
      metric: 'status-get',
    })
  }
}
