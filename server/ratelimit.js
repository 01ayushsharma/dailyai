// In-memory sliding-window rate limiter keyed by client IP (per process; use a shared store if you run several instances).
function rateLimit({ windowMs, max, message = 'Too many requests. Please slow down and try again shortly.', key = (req) => req.ip }) {
  const hits = new Map(); // key -> timestamps within the window
  const sweep = setInterval(() => {
    const cutoff = Date.now() - windowMs;
    for (const [k, list] of hits) {
      const fresh = list.filter((t) => t > cutoff);
      if (fresh.length) hits.set(k, fresh); else hits.delete(k);
    }
  }, Math.max(windowMs, 60_000));
  sweep.unref();

  const middleware = (req, res, next) => {
    const now = Date.now();
    const k = key(req);
    const list = (hits.get(k) || []).filter((t) => t > now - windowMs);
    if (list.length >= max) {
      res.set('Retry-After', String(Math.ceil((list[0] + windowMs - now) / 1000)));
      return next(Object.assign(new Error(message), { status: 429 }));
    }
    list.push(now);
    hits.set(k, list);
    next();
  };
  middleware.reset = () => hits.clear();
  return middleware;
}

module.exports = { rateLimit };
