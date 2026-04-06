/**
 * Cloudflare Workers + Express — https://developers.cloudflare.com/workers/tutorials/deploy-an-express-app/
 */
import { env } from 'cloudflare:workers'
import { httpServerHandler } from 'cloudflare:node'
import { createApp } from './app'
import { createD1TodoStore } from './store/d1'
import { allowListFromWorkerEnv } from './allow-list'

const app = createApp({
  allowList: allowListFromWorkerEnv(env),
  todoStore: createD1TodoStore(env.DB),
  cloudflarePagesProject: env.PAGES_PROJECT ?? 'saas-starter-web',
})

app.listen(3000)
export default httpServerHandler({ port: 3000 })
