import { type NextFunction, type Request, type Response } from 'express';
import { Histogram, Registry, collectDefaultMetrics } from 'prom-client';

export function createMetrics(): {
  registry: Registry;
  middleware: (req: Request, res: Response, next: NextFunction) => void;
} {
  const registry = new Registry();
  collectDefaultMetrics({ register: registry });
  const duration = new Histogram({
    name: 'http_request_duration_seconds',
    help: 'HTTP request duration in seconds',
    labelNames: ['method', 'route', 'status'],
    buckets: [0.01, 0.05, 0.1, 0.5, 1, 2.5],
    registers: [registry],
  });
  const middleware = (req: Request, res: Response, next: NextFunction): void => {
    const end = duration.startTimer();
    res.on('finish', () => {
      // the matched route pattern, never the raw URL (unbounded label values)
      const route =
        req.route?.path !== undefined ? `${req.baseUrl}${String(req.route.path)}` : 'unmatched';
      end({ method: req.method, route, status: String(res.statusCode) });
    });
    next();
  };
  return { registry, middleware };
}
