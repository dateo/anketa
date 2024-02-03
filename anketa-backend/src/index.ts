import * as Sentry from '@sentry/node'
import dotenv from 'dotenv'
import express, { type Request, type Response } from 'express'
import promMid from 'express-prometheus-middleware'
import * as https from 'https'
import path from 'path'

import expressAsyncHandler from 'express-async-handler'
import { routeApiStorageGetFact, routeApiStorageSetFact } from './api'
import { routeApiKeycloak } from './api/keycloak'

// initialize configuration
dotenv.config()
const PORT = process.env.SERVER_PORT ?? 3000

const app = express()

Sentry.init({
  dsn: 'https://3a45ce1cdc804fd1a4a5852cb708638b@sentry.genesis.exanio.cloud/22',
  integrations: [
    // enable HTTP calls tracing
    new Sentry.Integrations.Http({ tracing: true }),
    // enable Express.js middleware tracing
    new Sentry.Integrations.Express({ app })
  ],
  environment: process.env.NODE_ENV === 'development' ? 'Development' : 'Production',
  // We recommend adjusting this value in production, or using tracesSampler
  // for finer control
  tracesSampleRate: 1.0
})

// strict json
// app.use(express.json());

// The UI
app.use(express.static(path.join(__dirname, '../node_modules/anketa-ui')))
app.use('/ui/', express.static(path.join(__dirname, '../node_modules/anketa-ui')))

// apis
app.get('/api/keycloak.json', routeApiKeycloak)
app.get('/api/facts/:path', expressAsyncHandler(routeApiStorageGetFact))
app.put('/api/facts/:path', expressAsyncHandler(routeApiStorageSetFact))

// prometheus metrics
app.use(promMid({
  metricsPath: '/metrics',
  collectDefaultMetrics: true,
  requestDurationBuckets: [0.1, 0.5, 1, 1.5],
  requestLengthBuckets: [512, 1024, 5120, 10240, 51200, 102400],
  responseLengthBuckets: [512, 1024, 5120, 10240, 51200, 102400]
}))

// test stuff
app.get('/test', (req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, '../public', 'index.html'))
})

const options = {
} as any
if (process.env.TLS_KEY && process.env.TLS_CERT) {
  options.key = process.env.TLS_KEY
  options.cert = process.env.TLS_CERT
}
https.createServer(options, app).listen(PORT, function () {
  console.log(`Express server listening on port ${PORT}`)
})
