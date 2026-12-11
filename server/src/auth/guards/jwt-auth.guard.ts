import {
  CanActivate,
  ExecutionContext,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import jwt from 'jsonwebtoken';

import { env } from '../../config/env';
import type {
  AdminTokenPayload,
  AuthenticatedRequest,
} from '../types/auth.types';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const authHeader = request.headers.authorization;

    const token = authHeader?.startsWith('Bearer ')
      ? authHeader.split(' ')[1]
      : undefined;

    if (!token) {
      throw new UnauthorizedException('Access denied. Please login.');
    }

    if (!env.jwt.secret) {
      throw new InternalServerErrorException(
        'Authentication configuration error.',
      );
    }

    try {
      const decoded = jwt.verify(token, env.jwt.secret) as AdminTokenPayload;
      request.admin = decoded;
      return true;
    } catch {
      throw new UnauthorizedException('Invalid or expired token.');
    }
  }
}
