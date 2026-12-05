// src/lib/apiError.ts
import axios, { AxiosError } from 'axios';
import type { ApiErrorShape } from '../types/api.types';

/**
 * Normalizes any thrown value into a consistent shape.
 *
 * Handles:
 *  - Axios errors (HTTP responses, network errors, timeouts)
 *  - Plain Error instances
 *  - Everything else (strings, objects, undefined)
 */
export function normalizeApiError(error: unknown): ApiErrorShape {
  if (axios.isAxiosError(error)) {
    const err = error as AxiosError<ApiErrorShape>;

    // Backend returns `{ message, error? }`. Network errors have no response.
    const data = err.response?.data as ApiErrorShape | undefined;

    return {
      message: data?.message || err.message || 'Something went wrong',
      error: data?.error,
      status: err.response?.status,
    };
  }

  if (error instanceof Error) {
    return { message: error.message };
  }

  // Last resort — coerce whatever it is to a string
  if (typeof error === 'string') {
    return { message: error };
  }

  return { message: 'Unknown error' };
}