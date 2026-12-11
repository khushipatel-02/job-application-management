import {
  BadRequestException,
  HttpException,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

import { env } from '../config/env';
import { AuthRepository } from './auth.repository';
import { LoginDto } from './dto/login.dto';
import type { LoginResponse } from './types/auth.types';

@Injectable()
export class AuthService {
  constructor(private readonly authRepository: AuthRepository) {}

  async login(dto: LoginDto): Promise<LoginResponse> {
    const { username, password } = dto ?? {};

    if (
      typeof username !== 'string' ||
      !username.trim() ||
      typeof password !== 'string' ||
      !password
    ) {
      throw new BadRequestException('Username and password are required.');
    }

    try {
      const admin = await this.authRepository.findByUsername(username.trim());

      if (!admin) {
        throw new UnauthorizedException('Invalid username or password.');
      }

      const isPasswordValid = await bcrypt.compare(
        password,
        admin.password_hash,
      );

      if (!isPasswordValid) {
        throw new UnauthorizedException('Invalid username or password.');
      }

      if (!env.jwt.secret) {
        throw new Error('JWT_SECRET is missing in .env');
      }

      const token = jwt.sign(
        {
          adminId: admin.admin_id,
          username: admin.username,
        },
        env.jwt.secret,
        { expiresIn: env.jwt.expiresIn },
      );

      return {
        message: 'Login successful.',
        token,
        admin: {
          id: admin.admin_id,
          username: admin.username,
        },
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }

      console.error('Login error:', error);
      throw new InternalServerErrorException('Login failed. Please try again.');
    }
  }
}
