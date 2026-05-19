export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  meta: {
    timestamp: string;
    version: string;
  };
}

export function successResponse<T>(data: T): ApiResponse<T> {
  return {
    data,
    error: null,
    meta: {
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    }
  };
}

export function errorResponse<T>(message: string): ApiResponse<T> {
  return {
    data: null,
    error: message,
    meta: {
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    }
  };
}
