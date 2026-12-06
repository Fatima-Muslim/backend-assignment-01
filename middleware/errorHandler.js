import { resolveBaseUrl } from '../utils/baseUrl.js';

export function errorHandler(err, req, res, _next) {
  const isProduction = process.env.NODE_ENV === 'production';
  const isApiRequest = req.originalUrl === '/api' || req.originalUrl.startsWith('/api/');

  let statusCode = err.statusCode || err.status || 500;
  let message = err.message || 'Internal Server Error';

  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    statusCode = 400;
    message = 'Malformed JSON request payload.';
  }

  if (statusCode >= 500 && isProduction && err.name !== 'DatabaseUnavailableError') {
    message = 'An unexpected server error occurred.';
  }

  if (!isProduction && statusCode >= 500) {
    console.error(`[error] ${req.method} ${req.originalUrl}:`, err.message);
  }

  if (isApiRequest) {
    const payload = {
      message,
      status: statusCode,
    };

    if (!isProduction && statusCode >= 500 && err.stack && err.name !== 'DatabaseUnavailableError') {
      payload.detail = err.name;
    }

    return res.status(statusCode).json(payload);
  }

  return res.status(statusCode).render('pages/404', {
    title: `${statusCode} — Error | DummyJSON Clone`,
    description: message,
    currentPath: req.originalUrl,
    baseUrl: resolveBaseUrl(req),
    activeNav: '',
    errorStatus: statusCode,
    errorMessage: message,
  });
}
