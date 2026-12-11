import type { Request } from 'express';
import type { QueryResultRow } from 'pg';

export interface AdminRecord extends QueryResultRow {
  admin_id: number;
  username: string;
  password_hash: string;
}

export interface AdminTokenPayload {
  adminId: number;
  username: string;
}

export interface AuthenticatedRequest extends Request {
  admin?: AdminTokenPayload;
}

export interface LoginResponse {
  message: string;
  token: string;
  admin: {
    id: number;
    username: string;
  };
}
