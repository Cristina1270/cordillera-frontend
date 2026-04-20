export interface ApiSuccess<T> {
  status: 'success';
  data: T;
  timestamp: string;
}

export interface ApiError {
  status: 'error';
  message: string;
  code: string;
  timestamp: string;
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

export function isApiSuccess<T>(res: ApiResponse<T>): res is ApiSuccess<T> {
  return res.status === 'success';
}
