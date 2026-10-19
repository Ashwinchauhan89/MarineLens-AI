import { APP_CONFIG } from './config';

export class ApiError extends Error {
  status: number;
  data?: unknown;

  constructor(message: string, status: number, data?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

export interface RequestOptions extends RequestInit {
  timeoutMs?: number;
  params?: Record<string, string | number | boolean | undefined>;
}

class ApiClient {
  private baseUrl: string;
  private demoMode: boolean;

  constructor() {
    this.baseUrl = APP_CONFIG.apiBaseUrl;
    // Initialize demo mode from config or localStorage if in browser
    this.demoMode = APP_CONFIG.defaultDemoMode;
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('marinelens_demo_mode');
      if (stored !== null) {
        this.demoMode = stored === 'true';
      }
    }
  }

  public isDemoMode(): boolean {
    return this.demoMode;
  }

  public setDemoMode(value: boolean): void {
    this.demoMode = value;
    if (typeof window !== 'undefined') {
      localStorage.setItem('marinelens_demo_mode', String(value));
      window.dispatchEvent(new CustomEvent('marinelens_mode_change', { detail: { demoMode: value } }));
    }
  }

  public getBaseUrl(): string {
    return this.baseUrl;
  }

  public setBaseUrl(url: string): void {
    this.baseUrl = url;
    if (typeof window !== 'undefined') {
      localStorage.setItem('marinelens_api_url', url);
    }
  }

  public async fetch<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
    const { timeoutMs = 8000, params, ...fetchInit } = options;

    let url = `${this.baseUrl.replace(/\/$/, '')}/${endpoint.replace(/^\//, '')}`;

    if (params) {
      const query = new URLSearchParams();
      Object.entries(params).forEach(([key, val]) => {
        if (val !== undefined) {
          query.append(key, String(val));
        }
      });
      const queryString = query.toString();
      if (queryString) {
        url += (url.includes('?') ? '&' : '?') + queryString;
      }
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const response = await fetch(url, {
        ...fetchInit,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          ...fetchInit.headers,
        },
        signal: controller.signal,
      });

      clearTimeout(timer);

      if (!response.ok) {
        let errData;
        try {
          errData = await response.json();
        } catch {
          errData = await response.text();
        }
        throw new ApiError(
          response.statusText || `Request failed with status ${response.status}`,
          response.status,
          errData
        );
      }

      return (await response.json()) as T;
    } catch (err: unknown) {
      clearTimeout(timer);
      if (err instanceof ApiError) {
        throw err;
      }
      if (err instanceof Error) {
        if (err.name === 'AbortError') {
          throw new ApiError(`Request timeout after ${timeoutMs}ms: ${url}`, 408);
        }
        throw new ApiError(`Network error connecting to API: ${err.message}`, 0);
      }
      throw new ApiError('Unknown API request failure', 0);
    }
  }

  public async checkHealth(): Promise<{ ok: boolean; latencyMs: number; error?: string }> {
    const start = performance.now();
    try {
      await this.fetch('/health', { timeoutMs: 3000 });
      const latencyMs = Math.round(performance.now() - start);
      return { ok: true, latencyMs };
    } catch (err) {
      const latencyMs = Math.round(performance.now() - start);
      return {
        ok: false,
        latencyMs,
        error: err instanceof Error ? err.message : 'Connection failed',
      };
    }
  }
}

export const apiClient = new ApiClient();
