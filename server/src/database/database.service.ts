import { Injectable, OnModuleDestroy } from '@nestjs/common';
import type { QueryResult, QueryResultRow } from 'pg';

import { createPool } from './pool';

@Injectable()
export class DatabaseService implements OnModuleDestroy {
  private readonly pool = createPool();

  query<T extends QueryResultRow = QueryResultRow>(
    text: string,
    values: unknown[] = []
  ): Promise<QueryResult<T>> {
    return this.pool.query<T>(text, values);
  }

  async onModuleDestroy(): Promise<void> {
    await this.pool.end();
  }
}
