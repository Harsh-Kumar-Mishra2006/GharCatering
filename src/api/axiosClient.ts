// src/api/axiosClient.ts
import axios, { AxiosError, AxiosHeaders } from 'axios';
import { tokenStorage } from '../lib/tokenStorage';
import { normalizeApiError } from '../types/apiError';
import type { ApiErrorShape } from '../types/api.types';

/**
 * Single axios instance used everywhere.
 *
 * Responsibilities:
 *  - Base URL from env (falls back to `/api` so Vite dev proxy works)
 *  - Attach `Authorization: Bearer <token>` when a token exists
 *    (unless `config.skipAuth` is true)
 *  - Normalize all errors to `{ message, error?, status? }`
 *  - On 401 → wipe stored auth + fire a global `auth:unauthorized` event
 *    (AuthProvider listens to this and resets state)
 */

// Extend Axios config so callers can opt out of auth
declare module 'axios' {
  export interface AxiosRequestConfig {
    skipAuth?: boolean;
  }
}

export const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 20_000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// ── Request interceptor: attach token ──────────────────────────────
axiosClient.interceptors.request.use(
  (config) => {
    // Callers can opt out (login, register, refresh) so a stale/corrupt
    // token never pollutes public requests.
    if (config.skipAuth) {
      return config;
    }

    const token = tokenStorage.getToken();
    if (token) {
      // Axios normalizes all request headers to AxiosHeaders before interceptors run.
      if (config.headers instanceof AxiosHeaders) {
        config.headers.set('Authorization', `Bearer ${token}`);
      } else {
        // Defensive fallback for older Axios versions or custom clients.
        config.headers = AxiosHeaders.from(config.headers ?? {});
        config.headers.set('Authorization', `Bearer ${token}`);
      }
    }

    return config;
  },
  (error) => Promise.reject(normalizeApiError(error))
);

// ── Response interceptor: normalize errors, handle 401 ─────────────
axiosClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorShape>) => {
    const status = error.response?.status;

    if (status === 401) {
      // Only fire the global logout if we actually had a token — a failed
      // login attempt (no token yet) should NOT nuke unrelated state.
      const hadToken = !!tokenStorage.getToken();

      if (hadToken) {
        tokenStorage.clearAll();
        window.dispatchEvent(new Event('auth:unauthorized'));
      }
    }

    return Promise.reject(normalizeApiError(error));
  }
);