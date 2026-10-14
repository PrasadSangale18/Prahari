import { SafetyReport } from '../types/safety';
import { mockReports } from '../data/mockReports';

const STORAGE_KEY_REPORTS = 'prahari_persisted_reports';
const STORAGE_KEY_UPDATES = 'prahari_report_updates';
const STORAGE_KEY_DELETED = 'prahari_deleted_reports';

export class ReportStorageService {
  private static instance: ReportStorageService;
  public isInitialized = false;

  private constructor() {
    this.hydrateMockReports();
    // Run background sync with backend /api/reports
    if (typeof window !== 'undefined') {
      setTimeout(() => this.syncFromBackend(), 150);
    }
  }

  public static getInstance(): ReportStorageService {
    if (!ReportStorageService.instance) {
      ReportStorageService.instance = new ReportStorageService();
    }
    return ReportStorageService.instance;
  }

  /**
   * Immediately hydrate mockReports in memory from localStorage on page load
   */
  public hydrateMockReports(): void {
    if (typeof window === 'undefined') return;

    try {
      const persistedJson = localStorage.getItem(STORAGE_KEY_REPORTS);
      const updatesJson = localStorage.getItem(STORAGE_KEY_UPDATES);
      const deletedJson = localStorage.getItem(STORAGE_KEY_DELETED);

      const customReports: SafetyReport[] = persistedJson ? JSON.parse(persistedJson) : [];
      const updates: Record<string, Partial<SafetyReport>> = updatesJson ? JSON.parse(updatesJson) : {};
      const deletedIds: string[] = deletedJson ? JSON.parse(deletedJson) : [];

      // Remove deleted reports from mockReports
      if (deletedIds.length > 0) {
        for (let i = mockReports.length - 1; i >= 0; i--) {
          if (deletedIds.includes(mockReports[i].id)) {
            mockReports.splice(i, 1);
          }
        }
      }

      // Apply updates to existing mockReports
      for (const report of mockReports) {
        if (updates[report.id]) {
          Object.assign(report, updates[report.id]);
        }
      }

      // Prepend custom reports to mockReports if not already present
      for (const report of customReports) {
        const existingIdx = mockReports.findIndex(r => r.id === report.id);
        if (existingIdx !== -1) {
          // Merge updates
          Object.assign(mockReports[existingIdx], report, updates[report.id] || {});
        } else if (!deletedIds.includes(report.id)) {
          mockReports.unshift({
            ...report,
            ...(updates[report.id] || {})
          });
        }
      }

      this.isInitialized = true;
    } catch (e) {
      console.warn('Failed to hydrate reports from localStorage:', e);
    }
  }

  /**
   * Fetch latest reports from /api/reports serverless endpoint and merge
   */
  public async syncFromBackend(): Promise<void> {
    try {
      const response = await fetch('/api/reports', { method: 'GET' });
      if (response.ok) {
        const data = await response.json();
        if (data && Array.isArray(data.reports)) {
          const remoteReports: SafetyReport[] = data.reports;
          const currentCustom = this.getCustomReports();

          // Merge remote reports into local storage
          let changed = false;
          remoteReports.forEach(r => {
            if (!currentCustom.some(c => c.id === r.id)) {
              currentCustom.unshift(r);
              changed = true;
            }
          });

          if (changed) {
            localStorage.setItem(STORAGE_KEY_REPORTS, JSON.stringify(currentCustom));
            this.hydrateMockReports();
          }
        }
      }
    } catch (err) {
      // Offline or local dev without server
      console.debug('Background backend sync skipped:', err);
    }
  }

  /**
   * Get all custom reports from localStorage
   */
  public getCustomReports(): SafetyReport[] {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(STORAGE_KEY_REPORTS);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  /**
   * Return full active list of safety reports
   */
  public getActiveReports(): SafetyReport[] {
    this.hydrateMockReports();
    return mockReports;
  }

  /**
   * Save a single safety report permanently
   */
  public async saveReport(report: SafetyReport): Promise<SafetyReport> {
    const customReports = this.getCustomReports();
    const updated = [report, ...customReports.filter(r => r.id !== report.id)];

    // Persist to localStorage immediately
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY_REPORTS, JSON.stringify(updated));
    }

    // Update in-memory mockReports
    const existingIdx = mockReports.findIndex(r => r.id === report.id);
    if (existingIdx !== -1) {
      mockReports[existingIdx] = report;
    } else {
      mockReports.unshift(report);
    }

    // Asynchronously sync to backend /api/reports
    try {
      fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(report)
      }).catch(err => console.debug('Backend report save fallback:', err));
    } catch {
      // ignore
    }

    return report;
  }

  /**
   * Save multiple reports permanently (e.g. from Bulk Import)
   */
  public async saveMultipleReports(newReports: SafetyReport[]): Promise<void> {
    const customReports = this.getCustomReports();
    const map = new Map<string, SafetyReport>();
    newReports.forEach(r => map.set(r.id, r));
    customReports.forEach(r => {
      if (!map.has(r.id)) map.set(r.id, r);
    });

    const merged = Array.from(map.values());
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY_REPORTS, JSON.stringify(merged));
    }

    // Prepend to mockReports
    for (let i = newReports.length - 1; i >= 0; i--) {
      const r = newReports[i];
      if (!mockReports.some(m => m.id === r.id)) {
        mockReports.unshift(r);
      }
    }

    // Sync to backend
    for (const r of newReports.slice(0, 10)) {
      try {
        fetch('/api/reports', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(r)
        }).catch(() => {});
      } catch {
        // ignore
      }
    }
  }

  /**
   * Update report status or actionTaken permanently
   */
  public async updateReport(id: string, updates: Partial<SafetyReport>): Promise<boolean> {
    // 1. Update in-memory
    const rep = mockReports.find(r => r.id === id);
    if (rep) {
      Object.assign(rep, updates);
    }

    // 2. Persist update in localStorage
    if (typeof window !== 'undefined') {
      try {
        const raw = localStorage.getItem(STORAGE_KEY_UPDATES);
        const map = raw ? JSON.parse(raw) : {};
        map[id] = { ...(map[id] || {}), ...updates };
        localStorage.setItem(STORAGE_KEY_UPDATES, JSON.stringify(map));

        // Also update in prahari_persisted_reports if it's a custom report
        const custom = this.getCustomReports();
        const cIdx = custom.findIndex(c => c.id === id);
        if (cIdx !== -1) {
          Object.assign(custom[cIdx], updates);
          localStorage.setItem(STORAGE_KEY_REPORTS, JSON.stringify(custom));
        }
      } catch (e) {
        console.warn('Update persistence error:', e);
      }
    }

    // 3. Sync to backend
    try {
      fetch('/api/reports', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, updates })
      }).catch(() => {});
    } catch {
      // ignore
    }

    return true;
  }

  /**
   * Delete report permanently
   */
  public async deleteReport(id: string): Promise<boolean> {
    // 1. Remove from in-memory mockReports
    const idx = mockReports.findIndex(r => r.id === id);
    if (idx !== -1) {
      mockReports.splice(idx, 1);
    }

    // 2. Record deletion in localStorage
    if (typeof window !== 'undefined') {
      try {
        const rawDeleted = localStorage.getItem(STORAGE_KEY_DELETED);
        const deleted: string[] = rawDeleted ? JSON.parse(rawDeleted) : [];
        if (!deleted.includes(id)) {
          deleted.push(id);
          localStorage.setItem(STORAGE_KEY_DELETED, JSON.stringify(deleted));
        }

        // Remove from prahari_persisted_reports if present
        const custom = this.getCustomReports();
        const filtered = custom.filter(r => r.id !== id);
        localStorage.setItem(STORAGE_KEY_REPORTS, JSON.stringify(filtered));
      } catch (e) {
        console.warn('Delete persistence error:', e);
      }
    }

    // 3. Sync delete to backend
    try {
      fetch('/api/reports', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      }).catch(() => {});
    } catch {
      // ignore
    }

    return true;
  }
}

export const reportStorage = ReportStorageService.getInstance();
