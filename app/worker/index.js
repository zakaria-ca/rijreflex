import { env } from 'cloudflare:workers'
import { respond } from './web.js'
import assets from 'virtual:rijreflex-assets'

export default {
  fetch(request) {
    return respond(request, env.DB, assets)
  },
}
