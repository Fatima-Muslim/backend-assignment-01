import { resolveBaseUrl } from '../utils/baseUrl.js';

export function notFoundHandler(req, res, _next) {
  const isApiRequest = req.originalUrl === '/api' || req.originalUrl.startsWith('/api/');

  if (isApiRequest) {
    return res.status(404).json({
      message: `Endpoint ${req.method} ${req.originalUrl} not found`,
      status: 404,
    });
  }

  return res.status(404).render('pages/404', {
    title: '404 — Page Not Found | DummyJSON Clone',
    description: 'The requested page or documentation route could not be found.',
    currentPath: req.originalUrl,
    baseUrl: resolveBaseUrl(req),
    activeNav: '',
  });
}
