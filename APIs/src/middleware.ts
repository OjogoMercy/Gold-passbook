import type { ErrorRequestHandler, RequestHandler } from 'express';
import { HttpError } from './lib/errors.ts';

export const notFound: RequestHandler = () => {
  throw new HttpError(404, 'NOT_FOUND', 'Not found');
};

export const handleError: ErrorRequestHandler = (error, _request, response, _next) => {
  if (error instanceof HttpError) {
    response.status(error.status).json({
      error: { code: error.code, message: error.message, ...error.details },
    });
    return;
  }

  if (error.type === 'entity.parse.failed') {
    response.status(400).json({ error: { code: 'INVALID_REQUEST', message: 'Invalid JSON' } });
    return;
  }

  console.error(error);
  response.status(500).json({ error: { code: 'SERVER_ERROR', message: 'Something went wrong on our side' } });
};
