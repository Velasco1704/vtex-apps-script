import { IOClients } from '@vtex/api'

import { StatusClient } from './status'

// Extend the IO clients with your own. Each getter is lazily instantiated.
export class Clients extends IOClients {
  public get status() {
    return this.getOrSet('status', StatusClient)
  }
}
