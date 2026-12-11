import { Injectable } from '@nestjs/common';

import { DatabaseService } from '../database/database.service';
import type { AdminRecord } from './types/auth.types';

@Injectable()
export class AuthRepository {
  constructor(private readonly database: DatabaseService) {}

  async findByUsername(username: string): Promise<AdminRecord | null> {
    const result = await this.database.query<AdminRecord>(
      `
      SELECT admin_id, username, password_hash
      FROM admins
      WHERE username = $1
      `,
      [username],
    );

    return result.rows[0] ?? null;
  }
}
