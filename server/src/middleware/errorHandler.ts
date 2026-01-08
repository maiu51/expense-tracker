import { Request, Response, NextFunction } from 'express';

interface ErrorResponse {
  error: string;
  details?: string;
}

/**
 * Centralized error handling middleware
 * Formats all errors into consistent response format
 */
export const errorHandler = (
  err: Error | unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  // Error logging for development
  if (process.env.NODE_ENV === 'development') {
    console.error('Error:', err);
    if (err instanceof Error && err.stack) {
      console.error('Stack:', err.stack);
    } else if (typeof err === 'object' && err !== null && 'stack' in err) {
      console.error('Stack:', (err as { stack?: string }).stack);
    }
  }

  // Determine HTTP status code
  let statusCode = 500;
  let errorMessage = 'Internal server error';
  let errorDetails: string | undefined;

  // Type guard for error objects with statusCode
  const isErrorWithStatusCode = (e: unknown): e is { statusCode: number; message?: string; details?: string } => {
    return typeof e === 'object' && e !== null && 'statusCode' in e;
  };

  // Type guard for error objects with name and message
  const isErrorWithName = (e: unknown): e is { name: string; message?: string; details?: string; stack?: string } => {
    return typeof e === 'object' && e !== null && 'name' in e;
  };

  // Handle different error types
  if (isErrorWithStatusCode(err)) {
    // Custom error with status code
    statusCode = err.statusCode;
    errorMessage = err.message || errorMessage;
    errorDetails = err.details;
  } else if (isErrorWithName(err)) {
    if (err.name === 'ValidationError' || err.message?.includes('validation')) {
      // Validation errors
      statusCode = 400;
      errorMessage = err.message || 'Validation error';
      errorDetails = err.details;
    } else if (err.name === 'NotFoundError' || err.message?.includes('not found')) {
      // Not found errors
      statusCode = 404;
      errorMessage = err.message || 'Resource not found';
    } else {
      // Generic error with name
      errorMessage = err.message || errorMessage;
      if (process.env.NODE_ENV === 'development' && err.stack) {
        errorDetails = err.stack;
      }
    }
  } else if (err instanceof Error) {
    // Generic Error object
    errorMessage = err.message || errorMessage;
    if (process.env.NODE_ENV === 'development' && err.stack) {
      errorDetails = err.stack;
    }
  } else if (typeof err === 'string') {
    // String error
    errorMessage = err;
  }

  // Build error response
  const errorResponse: ErrorResponse = {
    error: errorMessage,
  };

  // Add details if available
  if (errorDetails) {
    errorResponse.details = errorDetails;
  }

  // Send error response
  res.status(statusCode).json(errorResponse);
};

