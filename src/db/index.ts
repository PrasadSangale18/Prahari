import Dexie, { type Table } from 'dexie';
import type { SafetyReport } from '../types/safety';
import { mockReports } from '../data/mockReports';

export class PrahariDatabase extends Dexie {
  reports!: Table<SafetyReport, string>;
  outbox!: Table<{ id?: number; action: string; payload: any; timestamp: number }, number>;
  meta!: Table<{ key: string; value: any }, string>;

  constructor() {
    super('PrahariSafetyDB');
    this.version(1).stores({
      reports: 'id, reportId, site, location, activity, classification, riskLevel, lifeSavingRule, date, status, priority, [site+classification]',
      outbox: '++id, action, timestamp',
      meta: 'key'
    });
  }

  /**
   * Seed baseline official reports if the database is freshly initialized
   */
  async seedInitialReports(): Promise<void> {
    const count = await this.reports.count();
    if (count === 0) {
      console.log('Seeding initial baseline safety reports into PrahariSafetyDB...');
      // Insert baseline reports
      await this.reports.bulkPut(mockReports);
      await this.meta.put({ key: 'last_seeded', value: Date.now() });
    }
  }
}

export const db = new PrahariDatabase();

// Automatically seed on initial load
db.seedInitialReports().catch(err => {
  console.warn('Initial DB seed warning:', err);
});
